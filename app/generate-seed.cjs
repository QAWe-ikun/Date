// Generate seed-data-full.json from src/data/plan.ts
const fs = require('fs');
const path = require('path');

// Read plan.ts and extract the data
const planPath = path.join(__dirname, 'src', 'data', 'plan.ts');
const content = fs.readFileSync(planPath, 'utf-8');

// Extract the WEEKS_DATA array using a more robust approach
// We'll parse the TypeScript manually
const weeks = [];

// Find all week objects using regex
const weekRegex = /\{\s*week:\s*"(W\d+)",\s*date:\s*"([^"]+)",\s*stage:\s*(\d+),\s*days:\s*\[/g;
let match;

// This is a simplified extraction - we'll use a node script to require the compiled version
// For now, let's write a simple approach: use the TypeScript compiler

// Alternative: write the data directly from what we know
const seedData = [];

// We'll generate the seed data by running the TypeScript file through ts-node
// Or simpler: just copy the data from plan.ts into JSON format

// Let me use a quick and dirty approach - eval the data portion
const dataMatch = content.match(/export const WEEKS_DATA: WeekPlan\[\] = (\[.*?\]);/s);
if (dataMatch) {
  // Replace TypeScript syntax with JavaScript
  let jsCode = dataMatch[1]
    .replace(/week:/g, '"week":')
    .replace(/date:/g, '"date":')
    .replace(/stage:/g, '"stage":')
    .replace(/days:/g, '"days":')
    .replace(/math:/g, '"math":')
    .replace(/challenge:/g, '"challenge":')
    .replace(/graphics:/g, '"graphics":')
    .replace(/physics:/g, '"physics":')
    .replace(/ml:/g, '"ml":')
    .replace(/\n\s*\/\/.*$/gm, '')
    .replace(/as const/g, '');

  try {
    const data = eval('(' + jsCode + ')');
    fs.writeFileSync(
      path.join(__dirname, 'server', 'seed-data-full.json'),
      JSON.stringify(data, null, 2)
    );
    console.log('Generated seed-data-full.json with', data.length, 'weeks');
  } catch (e) {
    console.error('Failed to parse:', e.message);
  }
} else {
  console.error('Could not find WEEKS_DATA in plan.ts');
}
