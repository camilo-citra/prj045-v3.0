import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import db, { initDb } from './database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seed() {
  console.log('Initializing database tables...');
  await initDb();

  const majorConcernsPath = path.resolve(__dirname, '../major_concerns.md');
  console.log('Reading major concerns from:', majorConcernsPath);

  if (!fs.existsSync(majorConcernsPath)) {
    console.error('Error: major_concerns.md not found at', majorConcernsPath);
    process.exit(1);
  }

  const content = fs.readFileSync(majorConcernsPath, 'utf-8');
  
  // Extract content between <!-- START_CONCERNS --> and <!-- END_CONCERNS -->
  const lines = content.split('\n');
  let insideConcerns = false;
  const records = [];

  for (const line of lines) {
    if (line.includes('<!-- START_CONCERNS -->')) {
      insideConcerns = true;
      continue;
    }
    if (line.includes('<!-- END_CONCERNS -->')) {
      insideConcerns = false;
      continue;
    }

    if (insideConcerns) {
      const trimmedLine = line.trim();
      if (!trimmedLine.startsWith('|')) continue;
      
      const cols = trimmedLine.split('|').map(s => s.trim());
      // cols[0] is empty because the line starts with '|'
      if (cols.length < 6) continue;
      
      // Skip header and separator lines
      if (cols[1].includes('Area / Category')) continue;
      if (cols[1].startsWith(':---') || cols[1].startsWith('---')) continue;

      // Parse fields
      let area = cols[1].replace(/\*\*/g, '').trim();
      
      // Normalize 'Engineering' to the strict predefined category 'Engineering & Structure'
      if (area === 'Engineering') {
        area = 'Engineering & Structure';
      }

      const concern = cols[2].replace(/\*\*/g, '').replace(/\*/g, '').trim();
      
      let rootCauses = cols[3].replace(/\*\*/g, '').replace(/\*/g, '').trim();
      if (rootCauses === '-') rootCauses = '';

      let prevMeasure = cols[4].trim();
      let status = 'Pending';
      if (prevMeasure.toLowerCase().includes('resolved')) {
        status = 'Resolved';
        prevMeasure = '';
      } else if (prevMeasure === '-') {
        prevMeasure = '';
      }

      // Strip potential trailing markers like "(Pending)"
      prevMeasure = prevMeasure.replace(/\(Pending\)$/i, '').trim();

      let accountable = cols[5].trim();
      if (accountable === '-') accountable = '';

      // Smart severity & impact estimation based on README guidelines
      let howBad = 2;
      let impact = 2;

      const lowerConcern = concern.toLowerCase();
      if (
        lowerConcern.includes('miss the june 26th') || 
        lowerConcern.includes('mvp completion date') || 
        lowerConcern.includes('critical blocker') ||
        lowerConcern.includes('liability') ||
        lowerConcern.includes('handover of responsibility')
      ) {
        howBad = 3;
        impact = 3;
      } else if (
        lowerConcern.includes('thermal bridge') || 
        lowerConcern.includes('crack') || 
        lowerConcern.includes('clashes') ||
        lowerConcern.includes('curing times') ||
        lowerConcern.includes('locked out')
      ) {
        howBad = 3;
        impact = 2;
      } else if (
        lowerConcern.includes('blocker') || 
        lowerConcern.includes('supply delays') ||
        lowerConcern.includes('misalignment')
      ) {
        howBad = 2;
        impact = 2;
      } else if (
        lowerConcern.includes('ambiguity') || 
        lowerConcern.includes('missing') || 
        lowerConcern.includes('unclear') ||
        lowerConcern.includes('permissions')
      ) {
        howBad = 2;
        impact = 1;
      }

      const overall = howBad * impact;

      records.push({
        howBad,
        impact,
        overall,
        area,
        concern,
        rootCauses,
        proposedMeasures: prevMeasure,
        actionItems: '',
        accountablePerson: accountable,
        status,
        meetingId: null
      });
    }
  }

  console.log(`Parsed ${records.length} records. Clearing existing post_mortem table...`);
  
  db.serialize(() => {
    db.run('DELETE FROM post_mortem', (err) => {
      if (err) {
        console.error('Error clearing database:', err);
        process.exit(1);
      }
    });

    const stmt = db.prepare(`
      INSERT INTO post_mortem (
        how_bad, impact, overall, area, concern, raised_by, root_causes, proposed_measures, action_items, accountable_person, status, meeting_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const record of records) {
      stmt.run(
        record.howBad,
        record.impact,
        record.overall,
        record.area,
        record.concern,
        'Team',
        record.rootCauses,
        record.proposedMeasures,
        record.actionItems,
        record.accountablePerson,
        record.status,
        record.meetingId
      );
    }

    stmt.finalize((err) => {
      if (err) {
        console.error('Error finalizing insertions:', err);
        process.exit(1);
      }
      console.log('Seeding completed successfully!');
      
      // Print count to verify
      db.get('SELECT COUNT(*) as count FROM post_mortem', (err, row) => {
        if (err) {
          console.error(err);
        } else {
          console.log(`Verified database contains ${row.count} records.`);
        }
        db.close();
      });
    });
  });
}

seed().catch(console.error);
