// Auto-seed from the plan data module
// This script imports the plan data from src/data/plan.ts (compiled) and seeds the DB

const fs = require("fs");
const path = require("path");
const { getDb } = require("./database");

// Read the compiled plan data or use inline data
function seedFromData(weeksData) {
  const db = getDb();

  // Check if already seeded
  const count = db.prepare("SELECT COUNT(*) as count FROM weeks").get();
  if (count.count > 0) {
    console.log("Database already seeded with", count.count, "records");
    db.close();
    return;
  }

  const stmt = db.prepare(
    `INSERT INTO weeks (week_id, date_range, stage, day_index, math, challenge, graphics, physics, ml)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  weeksData.forEach((week) => {
    week.days.forEach((day, dayIdx) => {
      stmt.run(
        week.week,
        week.date,
        week.stage,
        dayIdx,
        day.math || "",
        day.challenge || "",
        day.graphics || "",
        day.physics || "",
        day.ml || ""
      );
    });
  });

  stmt.finalize();
  db.close();
  console.log("Database seeded with", weeksData.length, "weeks");
}

// Try to load from JSON file first, fallback to requiring the data module
function autoSeed() {
  const jsonPath = path.join(__dirname, "seed-data-full.json");

  if (fs.existsSync(jsonPath)) {
    const data = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
    seedFromData(data);
    return;
  }

  // Try to require the seed-data module
  try {
    const seedData = require("./seed-data");
    if (seedData.WEEKS_DATA && seedData.WEEKS_DATA.length > 0) {
      seedFromData(seedData.WEEKS_DATA);
    } else {
      console.log("Seed data module empty, will seed on first API call");
    }
  } catch (e) {
    console.log("No seed data available yet:", e.message);
  }
}

module.exports = { autoSeed, seedFromData };
