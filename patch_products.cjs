const fs = require('fs');

let content = fs.readFileSync('src/components/sections/Section05Products.tsx', 'utf-8');

// Find the categories array definition.
// The easiest way is to re-parse the categories JSON and remove Indoor and Outdoor plants.
// But we wrote it as a JS array.
// Let's just find and remove the objects.

const indoorRegex = /\s*\{\s*en:\s*"Indoor Plants",\s*ar:\s*"نباتات داخلية",\s*img:[^}]*\},\s*/g;
const outdoorRegex = /\s*\{\s*en:\s*"Outdoor Plants",\s*ar:\s*"نباتات خارجية",\s*img:[^}]*\},\s*/g;

content = content.replace(indoorRegex, '');
content = content.replace(outdoorRegex, '');

fs.writeFileSync('src/components/sections/Section05Products.tsx', content);

