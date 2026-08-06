import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { exec } from 'child_process'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 5145,
    strictPort: true,
    proxy: {
      '/api/postmortem': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
      '/api/export': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  plugins: [
    react(),
    {
      name: 'api-server',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.method === 'POST' && req.url === '/api/update-status') {
            let body = '';
            req.on('data', chunk => {
              body += chunk.toString();
            });
            req.on('end', () => {
              try {
                const { id, description, status } = JSON.parse(body);
                console.log(`[API] Updating status for action item ${id} to ${status}`);
                
                const RAW_DIR = path.resolve(__dirname, 'Raw');
                const PUBLIC_DIR = path.resolve(__dirname, 'public/meetings');
                const ADJACENT_RAW_DIR = path.resolve(__dirname, '../prj045/Raw');

                // 1. Helper to update markdown files
                const updateMdFile = (dir, desc, newStatus) => {
                  if (!fs.existsSync(dir)) return;
                  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'));
                  for (const file of files) {
                    const filepath = path.join(dir, file);
                    const content = fs.readFileSync(filepath, 'utf-8');
                    if (content.includes(desc)) {
                      const lines = content.split('\n');
                      let updated = false;
                      const newLines = lines.map(line => {
                        if (line.includes(desc) && line.trim().startsWith('|')) {
                          const parts = line.split('|');
                          if (parts.length >= 5) {
                            const lastCol = parts[parts.length - 2].trim().toLowerCase();
                            if (['pending', 'open', 'in progress', 'done', 'closed', 'overdue'].includes(lastCol)) {
                              parts[parts.length - 2] = ` ${newStatus} `;
                              line = parts.join('|');
                              updated = true;
                            }
                          }
                        }
                        return line;
                      });
                      if (updated) {
                        fs.writeFileSync(filepath, newLines.join('\n'), 'utf-8');
                        console.log(`[API] Updated markdown file: ${filepath}`);
                      }
                    }
                  }
                };

                // Update in all three locations
                updateMdFile(RAW_DIR, description, status);
                updateMdFile(PUBLIC_DIR, description, status);
                updateMdFile(ADJACENT_RAW_DIR, description, status);

                // 2. Update SQLite Database tasks table directly
                const dbPath = path.resolve(__dirname, '../prj045/project_pm.db');
                let dbStatus = 'Pending';
                const normStatus = status.toLowerCase();
                if (normStatus === 'closed' || normStatus === 'done') {
                  dbStatus = 'Done';
                } else {
                  dbStatus = 'Pending';
                }

                const escapedDesc = description.replace(/'/g, "''");
                const sql = `UPDATE tasks SET current_status = '${dbStatus}' WHERE description = '${escapedDesc}' OR canonical_description = '${escapedDesc}';`;
                const dbCmd = `sqlite3 "${dbPath}" "${sql}"`;
                
                exec(dbCmd, (err, stdout, stderr) => {
                  if (err) {
                    console.error('[API] Error updating SQLite database:', stderr);
                  } else {
                    console.log('[API] Successfully updated SQLite database');
                  }
                  
                  // 3. Run sync_pm.py to rebuild database and Wiki registers
                  const syncCmd = '.venv/bin/python3 sync_pm.py';
                  const syncCwd = path.resolve(__dirname, '../prj045');
                  exec(syncCmd, { cwd: syncCwd }, (syncErr, syncStdout, syncStderr) => {
                    if (syncErr) {
                      console.error('[API] Error running sync_pm.py:', syncStderr);
                    } else {
                      console.log('[API] sync_pm.py executed successfully');
                      // Copy regenerated Wiki files back to workspace
                      const cpCmd = 'cp ../prj045/Wiki/*.md Wiki/';
                      exec(cpCmd, { cwd: __dirname }, (cpErr) => {
                        if (cpErr) {
                          console.error('[API] Error copying Wiki files:', cpErr);
                        } else {
                          console.log('[API] Wiki files successfully synced to workspace');
                        }
                      });
                    }
                  });
                });

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true }));
              } catch (e) {
                console.error('[API] Error processing request:', e);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: e.message }));
              }
            });
          } else if (req.method === 'POST' && req.url === '/api/ingest-meeting') {
            let body = '';
            req.on('data', chunk => {
              body += chunk.toString();
            });
            req.on('end', () => {
              try {
                const { filename, content } = JSON.parse(body);
                console.log(`[API] Ingesting meeting summary: ${filename}`);

                const RAW_DIR = path.resolve(__dirname, 'Raw');
                const PUBLIC_DIR = path.resolve(__dirname, 'public/meetings');
                const ADJACENT_RAW_DIR = path.resolve(__dirname, '../prj045/Raw');

                // 1. Write file to Raw directory in workspace
                if (!fs.existsSync(RAW_DIR)) fs.mkdirSync(RAW_DIR, { recursive: true });
                fs.writeFileSync(path.join(RAW_DIR, filename), content, 'utf-8');
                console.log(`[API] Saved to workspace Raw: ${filename}`);

                // 2. Write file to adjacent project Raw directory
                if (fs.existsSync(ADJACENT_RAW_DIR)) {
                  fs.writeFileSync(path.join(ADJACENT_RAW_DIR, filename), content, 'utf-8');
                  console.log(`[API] Saved to adjacent Raw: ${filename}`);
                }

                // 3. Write file to public/meetings directory
                if (!fs.existsSync(PUBLIC_DIR)) fs.mkdirSync(PUBLIC_DIR, { recursive: true });
                fs.writeFileSync(path.join(PUBLIC_DIR, filename), content, 'utf-8');
                console.log(`[API] Saved to public/meetings: ${filename}`);

                // 4. Update public/meetings/index.json
                const indexPath = path.join(PUBLIC_DIR, 'index.json');
                let files = [];
                if (fs.existsSync(indexPath)) {
                  files = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
                }
                if (!files.includes(filename)) {
                  files.push(filename);
                  files.sort((a, b) => {
                    const numA = parseInt(a.replace(/\D/g, '')) || 0;
                    const numB = parseInt(b.replace(/\D/g, '')) || 0;
                    return numA - numB;
                  });
                  fs.writeFileSync(indexPath, JSON.stringify(files, null, 2), 'utf-8');
                  console.log(`[API] Updated public/meetings/index.json`);
                }

                // 5. Run sync_pm.py to rebuild database and Wiki registers
                const syncCmd = '.venv/bin/python3 sync_pm.py';
                const syncCwd = path.resolve(__dirname, '../prj045');
                exec(syncCmd, { cwd: syncCwd }, (syncErr, syncStdout, syncStderr) => {
                  if (syncErr) {
                    console.error('[API] Error running sync_pm.py:', syncStderr);
                  } else {
                    console.log('[API] sync_pm.py executed successfully');
                    const cpCmd = 'cp ../prj045/Wiki/*.md Wiki/';
                    exec(cpCmd, { cwd: __dirname }, (cpErr) => {
                      if (cpErr) {
                        console.error('[API] Error copying Wiki files back:', cpErr);
                      } else {
                        console.log('[API] Wiki files successfully synced to workspace');
                      }
                    });
                  }
                });

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true }));
              } catch (e) {
                console.error('[API] Error processing request:', e);
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: e.message }));
              }
            });
          } else {
            next();
          }
        });
      }
    }
  ]
})
