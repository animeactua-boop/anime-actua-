const fs = require('fs');

const filePath = 'data/products.ts';
let content = fs.readFileSync(filePath, 'utf8');

let count = 0;
// Match "id": "prod-..." or "id": "TEMP_ID"
// The file uses double quotes for keys and values based on the view_file output
const newContent = content.replace(/"id":\s*"(prod-\d+|TEMP_ID)"/g, (match) => {
    count++;
    return `"id": "prod-${count}"`;
});

fs.writeFileSync(filePath, newContent);
console.log(`Re-indexed ${count} products.`);
