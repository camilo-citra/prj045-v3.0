// Robust Regex Markdown Parser for Meeting summaries

function parseDateString(str) {
  if (!str) return null;
  const cleanStr = str.replace(/[\*_]/g, '').trim();
  const months = {
    jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
    jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12'
  };
  const match = cleanStr.match(/([A-Za-z]+)\s+(\d{1,2})(?:[a-z]{2})?,?\s*(\d{4})?/i);
  if (match) {
    const m = months[match[1].toLowerCase().substring(0, 3)];
    const d = String(parseInt(match[2])).padStart(2, '0');
    const y = match[3] || new Date().getFullYear();
    if (m && d) {
      return `${y}-${m}-${d}`;
    }
  }
  // ISO check
  const isoMatch = cleanStr.match(/\d{4}-\d{2}-\d{2}/);
  if (isoMatch) return isoMatch[0];
  return null;
}

export function normalizeAndSplitAssignees(rawName) {
  if (!rawName) return ['Unassigned'];
  const clean = rawName.replace(/[\*_`]/g, '').trim();
  // Split on &, AND, commas, slashes, pluses
  const parts = clean.split(/\s*(?:&|(?:\bAND\b)|,|\/|\+)\s*/i)
    .map(p => p.trim())
    .filter(p => p.length > 0);
  return parts.length > 0 ? parts : ['Unassigned'];
}

export function parseMeetingSummary(text) {
  const lines = text.split('\n');
  let currentSection = '';
  
  const parsed = {
    meeting: {},
    metadata: {},
    participants: [],
    actionItems: [],
    decisions: [],
    risks: [],
    issues: [],
    dependencies: [],
    assumptions: [],
    schedule: [],
    metrics: { bpi: 1.0, spi: 1.0, progress: 0 },
    tags: []
  };
  
  // Extract date string if present in the text
  const dateRegex = /(?:Date\s*&\s*Time|Meeting\s*Date|Date)\s*\*{0,2}\s*:\s*\*?\*?\s*([^\n|]+)/gi;
  let dMatch;
  while ((dMatch = dateRegex.exec(text)) !== null) {
    const rawDateStr = dMatch[1].replace(/[\*_]/g, '').trim().split('|')[0].trim();
    const parsedDate = parseDateString(rawDateStr);
    if (parsedDate) {
      parsed.meeting.date = parsedDate;
      break;
    }
  }

  let currentTableHeaders = [];
  let lastRisk = null;
  let lastIssue = null;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Check for section headers
    if (line.startsWith('# ')) {
      currentSection = 'title';
      continue;
    } else if (line.startsWith('## ')) {
      currentSection = line.replace('##', '').trim().toLowerCase();
      currentTableHeaders = [];
      continue;
    } else if (line.startsWith('### ')) {
      currentSection = 'sub-' + line.replace('###', '').trim().toLowerCase();
      continue;
    } else if (/^\s*([1-8])\.\s+(Meeting Objective|Executive Summary|Agenda Items|Decisions Made|Risks|Action Items|Parking Lot|Next Meeting)/i.test(line)) {
      currentSection = line.replace(/^\s*[1-8]\.\s+/, '').trim().toLowerCase();
      currentTableHeaders = [];
      continue;
    }
    
    const cleanSection = currentSection.replace(/[\*\\]/g, '').toLowerCase();
    
    // Skip previous/recap sections to avoid duplicate parsing
    if (cleanSection.includes('from') || cleanSection.includes('previous') || cleanSection.includes('recap') || cleanSection.includes('review of')) {
      continue;
    }
    
    // Parse depending on section
    if (cleanSection.includes('meeting') && !cleanSection.includes('next')) {
      const match = line.match(/^-\s*\*\*(.*?)\*\*:\s*(.*)/);
      if (match) {
        const key = match[1].toLowerCase().replace(/\s+/g, '');
        parsed.meeting[key] = match[2].trim();
      }
    } else if (cleanSection.includes('metadata')) {
      const match = line.match(/^-\s*\*\*(.*?)\*\*:\s*(.*)/);
      if (match) {
        let key = match[1].toLowerCase().replace(/\s+/g, '');
        if (key === 'projectid') key = 'projectId';
        if (key === 'meetingid') key = 'meetingId';
        parsed.metadata[key] = match[2].trim();
      }
    } else if (cleanSection.includes('participants') || cleanSection.includes('attendees')) {
      if (line.startsWith('-')) {
        parsed.participants.push(line.substring(1).trim());
      }
    } else if (cleanSection.includes('action items') || cleanSection.includes('task list')) {
      // Custom format: - **ACT-001**: Description (Status: Open) or - **ACT-001**: Description
      const match = line.match(/^-\s*\*\*(ACT-\d+)\*\*:\s*(.*?)(?:\s*\((?:Status:\s*)?([^)]+)\))?$/i);
      if (match) {
        parsed.actionItems.push({
          id: match[1].trim(),
          description: match[2].trim(),
          status: match[3] ? match[3].trim() : 'Open',
          meetingDate: parsed.meeting.date || ''
        });
      }
    } else if (cleanSection.includes('metrics')) {
      const match = line.match(/^-\s*\*\*(.*?)\*\*:\s*(.*)/);
      if (match) {
        const key = match[1].toLowerCase().replace(/\s+/g, '');
        let val = parseFloat(match[2]);
        if (key.includes('bpi')) parsed.metrics.bpi = val;
        else if (key.includes('spi')) parsed.metrics.spi = val;
        else if (key.includes('progress')) parsed.metrics.progress = parseInt(match[2]) || 0;
      }
    } else if (cleanSection.includes('tags')) {
      if (line.startsWith('-')) {
        parsed.tags = line.substring(1).split(',').map(t => t.trim());
      }
    } else if (cleanSection.includes('decision')) {
      const decMatch = line.match(/^\s*(?:[*\-]\s*)?(?:\*\*(Decision\s*\d+)\*\*:\s*|Decision\s*\d+:\s*)(.*)/i);
      if (decMatch) {
        const desc = decMatch[2].trim();
        if (desc && desc.length > 5) {
          parsed.decisions.push({
            id: `DEC-${String(parsed.decisions.length + 1).padStart(3, '0')}`,
            decision: desc,
            approver: parsed.meeting.projectmanager || parsed.metadata.facilitator || 'All Team Members',
            date: parsed.meeting.date || new Date().toISOString().split('T')[0],
            status: 'Active'
          });
        }
      }
    } else if (cleanSection.includes('risk') || cleanSection.includes('issue') || cleanSection.includes('roadblock')) {
      const lineMatch = line.match(/^\s*(?:[*\-]\s+)?(?:\*\*)?(Risk\/Issue|Risk|Issue|Mitigation\/Next Step|Mitigation|Next Step|Action Plan)(?:\*\*)?(?::\s*|\s+)?(.*)/i);
      
      if (lineMatch) {
        const type = lineMatch[1].toLowerCase();
        const text = lineMatch[2].trim();
        
        if (type.includes('risk') || type.includes('issue')) {
          if (type.includes('risk')) {
            lastRisk = {
              id: `RSK-${String(parsed.risks.length + 1).padStart(3, '0')}`,
              description: text,
              probability: 'Medium',
              impact: 'Medium',
              owner: 'Unassigned',
              mitigation: '',
              status: 'Open'
            };
            parsed.risks.push(lastRisk);
            lastIssue = null;
          } else {
            lastIssue = {
              id: `ISS-${String(parsed.issues.length + 1).padStart(3, '0')}`,
              description: text,
              severity: 'Medium',
              owner: 'Unassigned',
              actionPlan: '',
              status: 'Open'
            };
            parsed.issues.push(lastIssue);
            lastRisk = null;
          }
        } else {
          if (lastRisk) {
            lastRisk.mitigation = text;
          } else if (lastIssue) {
            lastIssue.actionPlan = text;
          }
        }
      } else {
        const bulletMatch = line.match(/^(\s*)[*\-]\s+(.*)/);
        if (bulletMatch) {
          const indent = bulletMatch[1].length;
          const text = bulletMatch[2].trim();
          if (indent > 0) {
            const mitMatch = text.match(/^(?:[\*_](?:Mitigation\/Next Step|Mitigation|Next Step|Action Plan)[\*_]:\s*)?(.*)/i);
            const mitText = mitMatch ? mitMatch[1].trim() : text;
            if (lastRisk) {
              lastRisk.mitigation = mitText;
            } else if (lastIssue) {
              lastIssue.actionPlan = mitText;
            }
          }
        }
      }
    }
    
    // Parse tables for registers
    if (line.startsWith('|')) {
      const columns = line.split('|').map(c => c.trim()).filter((c, idx, arr) => idx > 0 && idx < arr.length - 1);
      if (columns.length === 0) continue;
      
      if (columns[0].startsWith('---') || columns[0].startsWith(':---')) {
        // Table divider
        continue;
      }
      
      if (currentTableHeaders.length === 0) {
        currentTableHeaders = columns.map(h => h.toLowerCase().replace(/\s+/g, ''));
      } else {
        const row = {};
        currentTableHeaders.forEach((header, idx) => {
          row[header] = columns[idx] || '';
        });
        
        // Push rows to appropriate register
        if (cleanSection.includes('decision')) {
          parsed.decisions.push({
            id: row.id || `DEC-0${parsed.decisions.length + 1}`,
            decision: row.decision || '',
            approver: row.approver || '',
            date: row.date || '',
            status: row.status || 'Active'
          });
        } else if (cleanSection.includes('action') || cleanSection.includes('task')) {
          const descKey = Object.keys(row).find(k => k.includes('task') || k.includes('action') || k.includes('description') || k.includes('item'));
          const assigneeKey = Object.keys(row).find(k => k.includes('assignee') || k.includes('responsible') || k.includes('owner') || k.includes('party'));
          const deadlineKey = Object.keys(row).find(k => k.includes('deadline') || k.includes('date'));
          const statusKey = Object.keys(row).find(k => k.includes('status'));
          const createdDateKey = Object.keys(row).find(k => k.includes('createddate') || k.includes('meetingdate') || k.includes('created') || (k.includes('date') && k !== deadlineKey));
          
          parsed.actionItems.push({
            id: row.id || `ACT-${String(parsed.actionItems.length + 1).padStart(3, '0')}`,
            description: descKey ? row[descKey].replace(/^\*\*|\*\*$/g, '').trim() : '',
            assignee: assigneeKey ? row[assigneeKey] : 'Unassigned',
            deadline: deadlineKey ? row[deadlineKey] : 'ASAP',
            status: statusKey ? row[statusKey] : 'Pending',
            meetingDate: createdDateKey && row[createdDateKey] ? row[createdDateKey] : (parsed.meeting.date || '')
          });
        } else if (cleanSection.includes('risk') && cleanSection.includes('register')) {
          parsed.risks.push({
            id: row.id || `RSK-0${parsed.risks.length + 1}`,
            description: row.description || '',
            probability: row.probability || 'Medium',
            impact: row.impact || 'Medium',
            owner: row.owner || '',
            mitigation: row.mitigationplan || row.mitigation || '',
            status: row.status || 'Open'
          });
        } else if (cleanSection.includes('issue')) {
          parsed.issues.push({
            id: row.id || `ISS-0${parsed.issues.length + 1}`,
            description: row.description || '',
            severity: row.severity || 'Medium',
            owner: row.owner || '',
            actionPlan: row.actionplan || '',
            status: row.status || 'Open'
          });
        } else if (cleanSection.includes('dependency')) {
          parsed.dependencies.push({
            id: row.id || `DEP-0${parsed.dependencies.length + 1}`,
            description: row.dependencydescription || row.description || '',
            predecessor: row.predecessor || '',
            successor: row.successor || '',
            status: row.status || 'Active'
          });
        } else if (cleanSection.includes('assumption')) {
          parsed.assumptions.push({
            id: row.id || `ASM-0${parsed.assumptions.length + 1}`,
            description: row.assumptiondescription || row.description || '',
            impact: row.impactoffailure || row.impact || '',
            status: row.status || 'Open'
          });
        } else if (cleanSection.includes('project plan') || cleanSection.includes('team schedule') || (cleanSection.includes('schedule') && !cleanSection.includes('risk'))) {
          parsed.schedule.push({
            id: row.id || `SCH-0${parsed.schedule.length + 1}`,
            task: row.task || row.build || row.taskactionitem || row.description || '',
            phase: row.phase || row.workstream || '',
            start: row.start || row.startdate || row.schedule || row.scheduletarget || '',
            end: row.end || row.enddate || row.deadline || '',
            owner: row.owner || row.assignee || row.responsibility || '',
            status: row.status || 'Open',
            notes: row.notes || row.criticalfocusareas || row.details || row.focus || ''
          });
        }
      }
    }
  }
  
  // Fill missing metadata details if needed
  if (!parsed.metadata.meetingId) {
    parsed.metadata.meetingId = `MTG-XXX`;
  }
  if (!parsed.meeting.date) {
    parsed.meeting.date = new Date().toISOString().split('T')[0];
  }
  
  return parsed;
}
