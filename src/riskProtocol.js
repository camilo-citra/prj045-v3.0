/**
 * Risk Management Protocol Engine
 * Provides semantic deduplication, similarity consolidation, and cross-section linking
 * for the Risk Register, Postmortem Learnings, and Action Items Ledger.
 */

// Common stop words to exclude from keyword extraction
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
  'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the', 'to', 'was', 'were', 'will',
  'with', 'or', 'this', 'risk', 'potential', 'may', 'cause', 'due', 'issue'
]);

/**
 * Extract normalized keywords from a text string.
 * @param {string} text 
 * @returns {Set<string>}
 */
export function extractKeywords(text) {
  if (!text) return new Set();
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 2 && !STOP_WORDS.has(t));
  return new Set(tokens);
}

/**
 * Calculate Jaccard similarity score between two texts (0.0 to 1.0)
 * @param {string} text1 
 * @param {string} text2 
 * @returns {number} Similarity score
 */
export function calculateSemanticSimilarity(text1, text2) {
  if (!text1 || !text2) return 0;
  const setA = extractKeywords(text1);
  const setB = extractKeywords(text2);
  
  if (setA.size === 0 || setB.size === 0) return 0;
  
  let intersectionCount = 0;
  setA.forEach(token => {
    if (setB.has(token)) intersectionCount++;
  });

  const unionSize = new Set([...setA, ...setB]).size;
  if (unionSize === 0) return 0;

  const jaccardScore = intersectionCount / unionSize;

  // Give bonus if one string's keywords are almost entirely contained in the other
  const overlapRatio = Math.max(intersectionCount / setA.size, intersectionCount / setB.size);
  
  return (jaccardScore * 0.6) + (overlapRatio * 0.4);
}

/**
 * Check if a newly recorded risk matches any existing risk entry.
 * @param {Object} newRisk 
 * @param {Array<Object>} existingRisks 
 * @param {number} threshold Default 0.40
 * @returns {Object|null} Matching risk object or null
 */
export function findSimilarRisk(newRisk, existingRisks, threshold = 0.40) {
  if (!newRisk || !existingRisks || existingRisks.length === 0) return null;
  
  const targetText = `${newRisk.id || ''} ${newRisk.description || ''} ${newRisk.title || ''}`;
  let bestMatch = null;
  let highestScore = 0;

  for (const existing of existingRisks) {
    if (existing.id === newRisk.id) continue;
    const existingText = `${existing.id || ''} ${existing.description || ''} ${existing.title || ''}`;
    const score = calculateSemanticSimilarity(targetText, existingText);
    
    if (score >= threshold && score > highestScore) {
      highestScore = score;
      bestMatch = { risk: existing, score };
    }
  }

  return bestMatch;
}

/**
 * Consolidate duplicate or semantically similar risks in a risk list.
 * Merges descriptions, combines mitigations, updates highest P x I metrics.
 * @param {Array<Object>} riskList 
 * @param {number} threshold Default 0.45
 * @returns {{ consolidatedList: Array<Object>, mergedCount: number, auditTrail: Array<Object> }}
 */
export function consolidateDuplicateRisks(riskList, threshold = 0.45) {
  if (!riskList || riskList.length === 0) {
    return { consolidatedList: [], mergedCount: 0, auditTrail: [] };
  }

  const consolidated = [];
  const auditTrail = [];
  const mergedIds = new Set();

  for (let i = 0; i < riskList.length; i++) {
    const current = riskList[i];
    if (mergedIds.has(current.id)) continue;

    let masterRisk = { ...current };
    let wasMerged = false;

    for (let j = i + 1; j < riskList.length; j++) {
      const candidate = riskList[j];
      if (mergedIds.has(candidate.id)) continue;

      const similarity = calculateSemanticSimilarity(masterRisk.description, candidate.description);
      if (similarity >= threshold) {
        mergedIds.add(candidate.id);
        wasMerged = true;

        // Consolidate P and I to maximum score
        const p1 = Number(masterRisk.probability) || 1;
        const p2 = Number(candidate.probability) || 1;
        const i1 = Number(masterRisk.impact) || 1;
        const i2 = Number(candidate.impact) || 1;

        masterRisk.probability = Math.max(p1, p2);
        masterRisk.impact = Math.max(i1, i2);

        // Merge mitigations if unique
        if (candidate.mitigation && !masterRisk.mitigation.includes(candidate.mitigation)) {
          masterRisk.mitigation = `${masterRisk.mitigation} | Consolidated: ${candidate.mitigation}`;
        }

        // Merge origin meeting references
        const origins = new Set([
          ...(masterRisk.originMeetings || [masterRisk.originMeeting || 'MTG-001']),
          candidate.originMeeting || 'MTG-001'
        ].filter(Boolean));
        masterRisk.originMeetings = Array.from(origins);

        auditTrail.push({
          masterId: masterRisk.id,
          absorbedId: candidate.id,
          similarityScore: (similarity * 100).toFixed(1) + '%',
          reason: `Merged "${candidate.description.substring(0, 40)}..." into "${masterRisk.id}"`
        });
      }
    }

    if (wasMerged) {
      masterRisk.consolidated = true;
    }
    consolidated.push(masterRisk);
  }

  return {
    consolidatedList: consolidated,
    mergedCount: mergedIds.size,
    auditTrail
  };
}

/**
 * Propagate risk register edits to related sections (Postmortem Learnings & Action Items).
 * @param {Object} updatedRisk 
 * @param {Array<Object>} postmortems 
 * @param {Array<Object>} actionItems 
 * @returns {{ updatedPostmortems: Array<Object>, updatedActions: Array<Object> }}
 */
export function syncRiskToRelatedSections(updatedRisk, postmortems = [], actionItems = []) {
  const updatedPostmortems = postmortems.map(pm => {
    // Check if postmortem is linked to this risk by ID or category
    const isLinked = pm.linkedRiskId === updatedRisk.id || 
                     calculateSemanticSimilarity(pm.problem || pm.description, updatedRisk.description) > 0.40;

    if (isLinked) {
      return {
        ...pm,
        linkedRiskId: updatedRisk.id,
        linkedRiskStatus: updatedRisk.status,
        proposedMeasures: updatedRisk.mitigation ? `${pm.proposedMeasures || ''} (Synced from Risk ${updatedRisk.id}: ${updatedRisk.mitigation})`.trim() : pm.proposedMeasures,
        accountablePerson: updatedRisk.owner && updatedRisk.owner !== 'Unassigned' ? updatedRisk.owner : pm.accountablePerson
      };
    }
    return pm;
  });

  const updatedActions = actionItems.map(act => {
    const isLinked = act.linkedRiskId === updatedRisk.id ||
                     calculateSemanticSimilarity(act.description, updatedRisk.description) > 0.45;

    if (isLinked) {
      return {
        ...act,
        linkedRiskId: updatedRisk.id,
        assignee: updatedRisk.owner && updatedRisk.owner !== 'Unassigned' ? updatedRisk.owner : act.assignee,
        status: updatedRisk.status.toLowerCase() === 'closed' ? 'Closed' : act.status
      };
    }
    return act;
  });

  return { updatedPostmortems, updatedActions };
}
