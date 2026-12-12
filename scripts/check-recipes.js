const fs = require('fs');
const path = require('path');
function fail(msg) { console.error('FAIL ' + msg); process.exit(1); }
function check(cond, msg) { if (!cond) fail(msg); }
const root = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'recipes.json'), 'utf8'));
check(Array.isArray(data) && data.length > 0, 'recipes.json must be a non-empty array');
const titles = new Set();
for (const e of data) {
  check(typeof e.title === 'string' && e.title.trim() !== '', 'entry missing title: ' + JSON.stringify(e));
  check(typeof e.ingredients === 'string' && e.ingredients.trim() !== '', 'entry missing ingredients for ' + e.title);
  check(typeof e.file === 'string', 'entry missing file for ' + e.title);
  check(fs.existsSync(path.join(root, e.file)), 'referenced recipe file missing: ' + e.file);
  titles.add(e.title);
}
console.log('PASS recipe-repo contract check (' + data.length + ' recipes, ' + titles.size + ' unique titles)');
