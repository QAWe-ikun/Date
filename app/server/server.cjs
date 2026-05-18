const express = require("express");
const path = require("path");
const cors = require("cors");
const fs = require("fs");
const initSqlJs = require("sql.js");

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_DIR = path.join(__dirname, "..", "data");
const DB_PATH = path.join(DATA_DIR, "study_plan.db");

app.use(cors());
app.use(express.json({ limit: "10mb" }));

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// sql.js helpers
function dbRun(sql, params = []) { db.run(sql, params); }
function dbAll(sql, params = []) {
  const stmt = db.prepare(sql); stmt.bind(params);
  const rows = []; while (stmt.step()) rows.push(stmt.getAsObject()); stmt.free();
  return rows;
}
function dbGet(sql, params = []) {
  const stmt = db.prepare(sql); stmt.bind(params);
  const row = stmt.step() ? stmt.getAsObject() : undefined; stmt.free();
  return row;
}
function saveDb() { fs.writeFileSync(DB_PATH, Buffer.from(db.export())); }

// ===== Init & Seed =====
let db;
async function initDb() {
  const SQL = await initSqlJs();
  const seedPath = path.join(__dirname, "seed-data-full.json");

  if (fs.existsSync(DB_PATH)) {
    db = new SQL.Database(fs.readFileSync(DB_PATH));
  } else {
    db = new SQL.Database();
  }

  db.run(`CREATE TABLE IF NOT EXISTS plan_data (
    week_id TEXT NOT NULL, day_index INTEGER NOT NULL,
    math TEXT, challenge TEXT, graphics TEXT, physics TEXT, ml TEXT,
    PRIMARY KEY (week_id, day_index)
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS weeks_meta (
    week_id TEXT PRIMARY KEY, date_range TEXT NOT NULL, stage INTEGER NOT NULL
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS completions (
    week_id TEXT NOT NULL, day_index INTEGER NOT NULL, branch TEXT NOT NULL,
    data TEXT NOT NULL DEFAULT '[]',
    PRIMARY KEY (week_id, day_index, branch)
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS edits (
    week_id TEXT NOT NULL, day_index INTEGER NOT NULL, branch TEXT NOT NULL,
    data TEXT NOT NULL DEFAULT '[]',
    PRIMARY KEY (week_id, day_index, branch)
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS custom_branches (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, color_index INTEGER NOT NULL DEFAULT 0
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS custom_tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    week_id TEXT NOT NULL, day_index INTEGER NOT NULL, branch TEXT NOT NULL,
    content TEXT NOT NULL
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS kimi_urls (
    task_key TEXT PRIMARY KEY, url TEXT NOT NULL
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS active_branches (
    week_id TEXT NOT NULL, day_index INTEGER NOT NULL, branch TEXT NOT NULL,
    PRIMARY KEY (week_id, day_index, branch)
  )`);

  // Cloud sync tables
  db.run(`CREATE TABLE IF NOT EXISTS sync_tokens (
    token TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    last_seen TEXT NOT NULL
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS sync_snapshots (
    token TEXT PRIMARY KEY,
    snapshot TEXT NOT NULL DEFAULT '{}',
    updated_at TEXT NOT NULL,
    FOREIGN KEY (token) REFERENCES sync_tokens(token)
  )`);
  saveDb();

  // Seed if empty
  const row = dbGet("SELECT COUNT(*) as c FROM plan_data");
  if (!row || row.c === 0) {
    if (fs.existsSync(seedPath)) {
      const data = JSON.parse(fs.readFileSync(seedPath, "utf-8"));
      for (const week of data) {
        dbRun("INSERT INTO weeks_meta (week_id, date_range, stage) VALUES (?, ?, ?)", [week.week, week.date, week.stage]);
        for (let i = 0; i < week.days.length; i++) {
          const d = week.days[i];
          dbRun("INSERT INTO plan_data (week_id, day_index, math, challenge, graphics, physics, ml) VALUES (?, ?, ?, ?, ?, ?, ?)", [week.week, i, d.math, d.challenge, d.graphics, d.physics, d.ml]);
        }
      }
      saveDb();
      console.log("Seeded", data.length, "weeks");
    }
  }
}

initDb();

// ===== Weeks API =====
app.get("/api/weeks", (req, res) => {
  try {
    const rows = dbAll(
      `SELECT w.week_id, w.date_range, w.stage, p.day_index, p.math, p.challenge, p.graphics, p.physics, p.ml
       FROM weeks_meta w LEFT JOIN plan_data p ON w.week_id = p.week_id
       ORDER BY w.week_id, p.day_index`
    );
    const weeks = {};
    rows.forEach((r) => {
      if (!weeks[r.week_id]) weeks[r.week_id] = { week: r.week_id, date: r.date_range, stage: r.stage, days: [] };
      if (r.day_index !== null) weeks[r.week_id].days[r.day_index] = { math: r.math||"", challenge: r.challenge||"", graphics: r.graphics||"", physics: r.physics||"", ml: r.ml||"" };
    });
    res.json(Object.values(weeks).sort((a,b) => parseInt(a.week.slice(1)) - parseInt(b.week.slice(1))));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Completions API =====
app.get("/api/completions", (req, res) => {
  try {
    const rows = dbAll("SELECT week_id, day_index, branch, data FROM completions");
    const result = {};
    rows.forEach((r) => {
      if (!result[r.week_id]) result[r.week_id] = {};
      if (!result[r.week_id][r.day_index]) result[r.week_id][r.day_index] = {};
      try { result[r.week_id][r.day_index][r.branch] = JSON.parse(r.data); } catch { result[r.week_id][r.day_index][r.branch] = []; }
    });
    res.json(result);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/completions/toggle", (req, res) => {
  const { weekId, dayIndex, branch, taskIndex } = req.body;
  if (!weekId || dayIndex === undefined || !branch || taskIndex === undefined) return res.status(400).json({ error: "Missing fields" });
  try {
    const row = dbGet("SELECT data FROM completions WHERE week_id=? AND day_index=? AND branch=?", [weekId, dayIndex, branch]);
    let arr = [];
    if (row) { try { arr = JSON.parse(row.data); } catch {} }
    arr[taskIndex] = !arr[taskIndex];
    dbRun(`INSERT INTO completions (week_id,day_index,branch,data) VALUES (?,?,?,?)
      ON CONFLICT(week_id,day_index,branch) DO UPDATE SET data=excluded.data`,
      [weekId, dayIndex, branch, JSON.stringify(arr)]);
    saveDb();
    res.json({ completed: !!arr[taskIndex] });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Edits API =====
app.get("/api/edits", (req, res) => {
  try {
    const rows = dbAll("SELECT week_id, day_index, branch, data FROM edits");
    const result = {};
    rows.forEach((r) => {
      if (!result[r.week_id]) result[r.week_id] = {};
      if (!result[r.week_id][r.day_index]) result[r.week_id][r.day_index] = {};
      try { result[r.week_id][r.day_index][r.branch] = JSON.parse(r.data); } catch { result[r.week_id][r.day_index][r.branch] = []; }
    });
    res.json(result);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/edits", (req, res) => {
  const { weekId, dayIndex, branch, data } = req.body;
  if (!weekId || dayIndex === undefined || !branch || data === undefined) return res.status(400).json({ error: "Missing fields" });
  try {
    dbRun(`INSERT INTO edits (week_id,day_index,branch,data) VALUES (?,?,?,?)
      ON CONFLICT(week_id,day_index,branch) DO UPDATE SET data=excluded.data`,
      [weekId, dayIndex, branch, JSON.stringify(data)]);
    saveDb();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Custom Branches API =====
app.get("/api/custom-branches", (req, res) => {
  try { const rows = dbAll("SELECT id, name, color_index as colorIndex FROM custom_branches"); res.json(rows); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/custom-branches", (req, res) => {
  const { id, name, colorIndex } = req.body;
  if (!id || !name) return res.status(400).json({ error: "Missing fields" });
  try {
    dbRun("INSERT INTO custom_branches (id, name, color_index) VALUES (?, ?, ?)", [id, name, colorIndex || 0]);
    saveDb();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put("/api/custom-branches/:id", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Missing name" });
  try { dbRun("UPDATE custom_branches SET name=? WHERE id=?", [name, req.params.id]); saveDb(); res.json({ success: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete("/api/custom-branches/:id", (req, res) => {
  try {
    dbRun("DELETE FROM custom_branches WHERE id=?", [req.params.id]);
    dbRun("DELETE FROM custom_tasks WHERE branch=?", [req.params.id]);
    dbRun("DELETE FROM completions WHERE branch=?", [req.params.id]);
    dbRun("DELETE FROM edits WHERE branch=?", [req.params.id]);
    dbRun("DELETE FROM active_branches WHERE branch=?", [req.params.id]);
    saveDb();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Custom Tasks API =====
app.get("/api/custom-tasks", (req, res) => {
  try {
    const rows = dbAll("SELECT week_id, day_index, branch, content FROM custom_tasks ORDER BY id");
    const result = {};
    rows.forEach((r) => {
      if (!result[r.week_id]) result[r.week_id] = {};
      if (!result[r.week_id][r.day_index]) result[r.week_id][r.day_index] = {};
      if (!result[r.week_id][r.day_index][r.branch]) result[r.week_id][r.day_index][r.branch] = [];
      result[r.week_id][r.day_index][r.branch].push(r.content);
    });
    res.json(result);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/custom-tasks", (req, res) => {
  const { weekId, dayIndex, branch, content } = req.body;
  if (!weekId || dayIndex === undefined || !branch || !content) return res.status(400).json({ error: "Missing fields" });
  try {
    dbRun("INSERT INTO custom_tasks (week_id, day_index, branch, content) VALUES (?, ?, ?, ?)", [weekId, dayIndex, branch, content]);
    saveDb();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete("/api/custom-tasks", (req, res) => {
  const { weekId, dayIndex, branch, taskIndex } = req.body;
  if (!weekId || dayIndex === undefined || !branch || taskIndex === undefined) return res.status(400).json({ error: "Missing fields" });
  try {
    const rows = dbAll("SELECT id FROM custom_tasks WHERE week_id=? AND day_index=? AND branch=? ORDER BY id", [weekId, dayIndex, branch]);
    if (rows[taskIndex]) {
      dbRun("DELETE FROM custom_tasks WHERE id=?", [rows[taskIndex].id]);
      saveDb();
    }
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Kimi URLs API =====
app.get("/api/kimi-urls", (req, res) => {
  try { const rows = dbAll("SELECT task_key, url FROM kimi_urls"); const result = {}; rows.forEach(r => result[r.task_key] = r.url); res.json(result); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/kimi-urls", (req, res) => {
  const { taskKey, url } = req.body;
  if (!taskKey || !url) return res.status(400).json({ error: "Missing fields" });
  try { dbRun(`INSERT INTO kimi_urls (task_key, url) VALUES (?, ?) ON CONFLICT(task_key) DO UPDATE SET url=excluded.url`, [taskKey, url]); saveDb(); res.json({ success: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete("/api/kimi-urls/:taskKey", (req, res) => {
  try { dbRun("DELETE FROM kimi_urls WHERE task_key=?", [req.params.taskKey]); saveDb(); res.json({ success: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Active Branches API =====
app.get("/api/active-branches", (req, res) => {
  try {
    const rows = dbAll("SELECT week_id, day_index, branch FROM active_branches");
    const result = {};
    rows.forEach((r) => {
      if (!result[r.week_id]) result[r.week_id] = {};
      if (!result[r.week_id][r.day_index]) result[r.week_id][r.day_index] = [];
      result[r.week_id][r.day_index].push(r.branch);
    });
    res.json(result);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post("/api/active-branches", (req, res) => {
  const { weekId, dayIndex, branch } = req.body;
  if (!weekId || dayIndex === undefined || !branch) return res.status(400).json({ error: "Missing fields" });
  try { dbRun(`INSERT INTO active_branches (week_id, day_index, branch) VALUES (?, ?, ?) ON CONFLICT DO NOTHING`, [weekId, dayIndex, branch]); saveDb(); res.json({ success: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete("/api/active-branches", (req, res) => {
  const { weekId, dayIndex, branch } = req.body;
  if (!weekId || dayIndex === undefined || !branch) return res.status(400).json({ error: "Missing fields" });
  try { dbRun("DELETE FROM active_branches WHERE week_id=? AND day_index=? AND branch=?", [weekId, dayIndex, branch]); saveDb(); res.json({ success: true }); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Reset API =====
app.post("/api/reset", (req, res) => {
  try {
    dbRun("DELETE FROM completions");
    dbRun("DELETE FROM edits");
    dbRun("DELETE FROM custom_tasks");
    dbRun("DELETE FROM custom_branches");
    dbRun("DELETE FROM kimi_urls");
    dbRun("DELETE FROM active_branches");
    saveDb();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Stats =====
app.get("/api/stats", (req, res) => {
  try {
    const rows = dbAll("SELECT branch, data FROM completions");
    let total = 0, completed = 0;
    const bs = {};
    rows.forEach((r) => {
      let arr = []; try { arr = JSON.parse(r.data); } catch {}
      arr.forEach((v) => { total++; if (v) completed++; });
      if (!bs[r.branch]) bs[r.branch] = { total: 0, completed: 0 };
      arr.forEach((v) => { bs[r.branch].total++; if (v) bs[r.branch].completed++; });
    });
    const bp = {};
    Object.keys(bs).forEach((b) => { bp[b] = bs[b].total === 0 ? 0 : Math.round((bs[b].completed / bs[b].total) * 100); });
    res.json({ total, completed, overall: total === 0 ? 0 : Math.round((completed / total) * 100), branches: bp });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ===== Cloud Sync API =====

// Auth middleware
function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  const token = auth.slice(7);
  const row = dbGet("SELECT token FROM sync_tokens WHERE token=?", [token]);
  if (!row) return res.status(401).json({ error: "Invalid token" });
  dbRun("UPDATE sync_tokens SET last_seen=? WHERE token=?", [new Date().toISOString(), token]);
  req.syncToken = token;
  next();
}

// Register device
app.post("/api/sync/register", (req, res) => {
  try {
    const crypto = require("crypto");
    const token = crypto.randomBytes(16).toString("hex");
    const now = new Date().toISOString();
    dbRun("INSERT INTO sync_tokens (token, created_at, last_seen) VALUES (?, ?, ?)", [token, now, now]);
    dbRun("INSERT INTO sync_snapshots (token, snapshot, updated_at) VALUES (?, ?, ?)", [token, "{}", now]);
    saveDb();
    res.json({ token });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Push snapshot
app.post("/api/sync/push", authenticate, (req, res) => {
  try {
    const snapshot = JSON.stringify(req.body);
    const now = new Date().toISOString();
    dbRun("UPDATE sync_snapshots SET snapshot=?, updated_at=? WHERE token=?", [snapshot, now, req.syncToken]);
    saveDb();
    res.json({ success: true, timestamp: now });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Pull snapshot
app.get("/api/sync/pull", authenticate, (req, res) => {
  try {
    const row = dbGet("SELECT snapshot, updated_at FROM sync_snapshots WHERE token=?", [req.syncToken]);
    if (!row) return res.json({ completions: {}, edits: {}, customTasks: {}, kimiUrls: {}, customBranches: [], activeBranches: {} });
    let data;
    try { data = JSON.parse(row.snapshot); } catch { data = {}; }
    res.json({ ...data, timestamp: row.updated_at });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Static files
const distPath = path.join(__dirname, "..", "dist");
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res) => res.sendFile(path.join(distPath, "index.html")));
}

app.listen(PORT, () => console.log(`Server on port ${PORT}`));
