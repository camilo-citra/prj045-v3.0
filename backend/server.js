import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import db, { initDb } from './database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Database Table on Startup
initDb()
  .then(() => {
    console.log('SQLite tables verified successfully.');
  })
  .catch((err) => {
    console.error('Failed to initialize database tables:', err);
  });

// Helper function to sync database records to Wiki/post_mortem.md
function syncWikiPostMortem() {
  db.all('SELECT * FROM post_mortem ORDER BY area ASC, id ASC', [], (err, rows) => {
    if (err) {
      console.error('Error fetching records for Wiki sync:', err);
      return;
    }
    
    let content = `# Post Mortem & Learnings Register\n\n`;
    content += `This register compiles key project issues, problems, root causes, and learnings identified during meetings. These items are parsed automatically from meeting minutes and synced to their corresponding action items to distribute as persistent project knowledge.\n\n`;
    content += `---\n\n`;
    
    const grouped = {};
    for (const row of rows) {
      const area = row.area || 'Other / General';
      if (!grouped[area]) grouped[area] = [];
      grouped[area].push(row);
    }
    
    for (const [area, items] of Object.entries(grouped)) {
      content += `## ${area}\n\n`;
      for (const item of items) {
        const dateStr = item.date_raised ? ` *(${item.date_raised})*` : '';
        content += `### ${item.concern}${dateStr}\n\n`;
        content += `- **Description**: ${item.concern}\n`;
        if (item.root_causes) {
          content += `- **Assumed Root Causes**: ${item.root_causes}\n`;
        }
        if (item.proposed_measures) {
          content += `- **Proposed Measures (Prevention)**: ${item.proposed_measures}\n`;
        }
        if (item.action_items) {
          content += `- **Specific Action Item**: ${item.action_items}\n`;
        }
        if (item.accountable_person) {
          content += `- **Accountable Person**: ${item.accountable_person}\n`;
        }
        content += `- **Action Item Status**: **${item.status || 'Pending'}**\n`;
        content += `- **Severity**: How Bad = ${item.how_bad || 2}, Impact = ${item.impact || 2} (Overall Score = ${item.overall || 4})\n\n`;
      }
    }
    
    content += `---\n`;
    content += `*Note: This page is compiled automatically by the PM Agent Environment. Do not modify this page directly.*\n`;
    
    const wikiPath = path.resolve(__dirname, '../Wiki/post_mortem.md');
    try {
      fs.writeFileSync(wikiPath, content, 'utf-8');
      console.log(`[Wiki Sync] Successfully synced postmortem data to ${wikiPath}`);
    } catch (fsErr) {
      console.error('[Wiki Sync] Error writing to Wiki/post_mortem.md:', fsErr);
    }
  });
}

// Helper function to escape CSV cell contents
function escapeCsv(val) {
  if (val === null || val === undefined) return '';
  let str = String(val);
  // Replace newlines with spaces to avoid breaking CSV rows, and escape double quotes
  str = str.replace(/\r?\n|\r/g, ' ');
  if (/[",]/.test(str)) {
    str = '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

// 1. GET all postmortems with filters
app.get('/api/postmortem', (req, res) => {
  let query = 'SELECT * FROM post_mortem WHERE 1=1';
  const params = [];

  if (req.query.area) {
    query += ' AND area = ?';
    params.push(req.query.area);
  }
  if (req.query.status) {
    query += ' AND status = ?';
    params.push(req.query.status);
  }
  if (req.query.severity) {
    query += ' AND how_bad = ?';
    params.push(parseInt(req.query.severity));
  }
  if (req.query.search) {
    query += ' AND (concern LIKE ? OR root_causes LIKE ? OR proposed_measures LIKE ? OR accountable_person LIKE ?)';
    const searchVal = `%${req.query.search}%`;
    params.push(searchVal, searchVal, searchVal, searchVal);
  }

  // Sort by overall risk score descending, then by id descending
  query += ' ORDER BY overall DESC, id DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      console.error('Error fetching postmortems:', err);
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// 2. GET a single postmortem
app.get('/api/postmortem/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM post_mortem WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (!row) {
      res.status(404).json({ error: 'Postmortem item not found' });
    } else {
      res.json(row);
    }
  });
});

// 3. POST create a new postmortem (overall dynamically calculated)
app.post('/api/postmortem', (req, res) => {
  const {
    how_bad,
    impact,
    area,
    concern,
    raised_by,
    root_causes,
    proposed_measures,
    action_items,
    accountable_person,
    status,
    meeting_id,
    estimated_cost_impact,
    estimated_days_delayed,
    score_justification,
    date_raised,
    date_acknowledged,
    date_resolved
  } = req.body;

  if (!area || !concern) {
    return res.status(400).json({ error: 'Area/Category and Concern are required fields.' });
  }

  const howBadVal = parseInt(how_bad) || 2;
  const impactVal = parseInt(impact) || 2;
  const overall = howBadVal * impactVal;
  const statusVal = status || 'Pending';
  const raisedByVal = raised_by || 'Team';

  const query = `
    INSERT INTO post_mortem (
      how_bad, impact, overall, area, concern, raised_by, root_causes, proposed_measures, action_items, accountable_person, status, meeting_id,
      estimated_cost_impact, estimated_days_delayed, score_justification, date_raised, date_acknowledged, date_resolved
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [
    howBadVal,
    impactVal,
    overall,
    area,
    concern,
    raisedByVal,
    root_causes || '',
    proposed_measures || '',
    action_items || '',
    accountable_person || '',
    statusVal,
    meeting_id || null,
    parseFloat(estimated_cost_impact) || 0,
    parseInt(estimated_days_delayed) || 0,
    score_justification || '',
    date_raised || new Date().toISOString().split('T')[0],
    date_acknowledged || null,
    date_resolved || null
  ], function (err) {
    if (err) {
      console.error('Error inserting postmortem:', err);
      res.status(500).json({ error: err.message });
    } else {
      syncWikiPostMortem();
      res.status(201).json({
        message: 'Postmortem record created successfully',
        id: this.lastID,
        how_bad: howBadVal,
        impact: impactVal,
        overall
      });
    }
  });
});

// 4. PUT update an existing postmortem
app.put('/api/postmortem/:id', (req, res) => {
  const { id } = req.params;
  const {
    how_bad,
    impact,
    area,
    concern,
    raised_by,
    root_causes,
    proposed_measures,
    action_items,
    accountable_person,
    status,
    meeting_id,
    estimated_cost_impact,
    estimated_days_delayed,
    score_justification,
    date_raised,
    date_acknowledged,
    date_resolved
  } = req.body;

  db.get('SELECT * FROM post_mortem WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Postmortem item not found' });
    }

    const finalHowBad = how_bad !== undefined ? parseInt(how_bad) : row.how_bad;
    const finalImpact = impact !== undefined ? parseInt(impact) : row.impact;
    const finalOverall = finalHowBad * finalImpact;

    const query = `
      UPDATE post_mortem SET
        how_bad = ?,
        impact = ?,
        overall = ?,
        area = ?,
        concern = ?,
        raised_by = ?,
        root_causes = ?,
        proposed_measures = ?,
        action_items = ?,
        accountable_person = ?,
        status = ?,
        meeting_id = ?,
        estimated_cost_impact = ?,
        estimated_days_delayed = ?,
        score_justification = ?,
        date_raised = ?,
        date_acknowledged = ?,
        date_resolved = ?
      WHERE id = ?
    `;

    db.run(query, [
      finalHowBad,
      finalImpact,
      finalOverall,
      area !== undefined ? area : row.area,
      concern !== undefined ? concern : row.concern,
      raised_by !== undefined ? raised_by : row.raised_by,
      root_causes !== undefined ? root_causes : row.root_causes,
      proposed_measures !== undefined ? proposed_measures : row.proposed_measures,
      action_items !== undefined ? action_items : row.action_items,
      accountable_person !== undefined ? accountable_person : row.accountable_person,
      status !== undefined ? status : row.status,
      meeting_id !== undefined ? meeting_id : row.meeting_id,
      estimated_cost_impact !== undefined ? parseFloat(estimated_cost_impact) : (row.estimated_cost_impact || 0),
      estimated_days_delayed !== undefined ? parseInt(estimated_days_delayed) : (row.estimated_days_delayed || 0),
      score_justification !== undefined ? score_justification : row.score_justification,
      date_raised !== undefined ? date_raised : row.date_raised,
      date_acknowledged !== undefined ? date_acknowledged : row.date_acknowledged,
      date_resolved !== undefined ? date_resolved : row.date_resolved,
      id
    ], (updateErr) => {
      if (updateErr) {
        console.error('Error updating postmortem:', updateErr);
        res.status(500).json({ error: updateErr.message });
      } else {
        syncWikiPostMortem();
        res.json({
          message: 'Postmortem record updated successfully',
          id
        });
      }
    });
  });
});

// 5. GET metrics summary (Total Cost, Days Delayed, Avg TTR per DRI)
app.get('/api/postmortem/metrics', (req, res) => {
  const query = `
    SELECT 
      SUM(estimated_cost_impact) as total_cost_impact,
      SUM(estimated_days_delayed) as total_days_delayed,
      COUNT(id) as total_issues,
      SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) as resolved_issues,
      SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending_issues,
      SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) as in_progress_issues
    FROM post_mortem
  `;

  db.get(query, [], (err, summary) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Get TTR per DRI
    const driQuery = `
      SELECT accountable_person as dri, COUNT(id) as total_count, SUM(estimated_cost_impact) as cost_impact
      FROM post_mortem
      WHERE accountable_person IS NOT NULL AND accountable_person != ''
      GROUP BY accountable_person
    `;

    db.all(driQuery, [], (driErr, driRows) => {
      if (driErr) {
        return res.status(500).json({ error: driErr.message });
      }
      res.json({
        summary,
        driMetrics: driRows
      });
    });
  });
});

// 5. DELETE a postmortem record
app.delete('/api/postmortem/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM post_mortem WHERE id = ?', [id], (err) => {
    if (err) {
      console.error('Error deleting postmortem:', err);
      res.status(500).json({ error: err.message });
    } else {
      syncWikiPostMortem();
      res.json({ message: 'Postmortem record deleted successfully', id });
    }
  });
});

// 6. GET export all postmortem records to a CSV file
app.get('/api/export', (req, res) => {
  db.all('SELECT * FROM post_mortem ORDER BY overall DESC, id ASC', [], (err, rows) => {
    if (err) {
      console.error('Error during CSV export query:', err);
      return res.status(500).json({ error: err.message });
    }

    const headers = [
      'ID',
      'Severity (How Bad)',
      'Impact',
      'Overall Risk Score',
      'Area / Category',
      'Concern',
      'Raised By',
      'Root Causes',
      'Proposed Measures',
      'Action Items',
      'Accountable DRI',
      'Status'
    ];

    let csvContent = headers.join(',') + '\n';

    for (const row of rows) {
      const line = [
        row.id,
        row.how_bad,
        row.impact,
        row.overall,
        row.area,
        row.concern,
        row.raised_by,
        row.root_causes,
        row.proposed_measures,
        row.action_items,
        row.accountable_person,
        row.status
      ].map(escapeCsv).join(',');
      csvContent += line + '\n';
    }

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="prj045_postmortem_export.csv"');
    res.status(200).send(csvContent);
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});

