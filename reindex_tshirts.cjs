const fs = require('fs');
const path = require('path');

const filePath = 'data/tshirts.ts';
const absolutePath = path.resolve(filePath);
let content = fs.readFileSync(absolutePath, 'utf8');

const lines = content.split('\n');
let currentId = 1;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Match "id": "tshirt-number"
    const idRegex = /"id": "tshirt-\d+"/;
    if (line.match(idRegex)) {
        lines[i] = line.replace(idRegex, `"id": "tshirt-${currentId}"`);
        currentId++;
    }
}

fs.writeFileSync(absolutePath, lines.join('\n'));
console.log(`Re-indexed ${currentId - 1} t-shirts.`);
