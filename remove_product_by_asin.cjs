const fs = require('fs');
const path = require('path');

const filePath = process.argv[2];
const asinToRemove = process.argv[3];

if (!filePath || !asinToRemove) {
    console.error('Usage: node remove_product_by_asin.cjs <file_path> <asin>');
    process.exit(1);
}

const absolutePath = path.resolve(filePath);
let content = fs.readFileSync(absolutePath, 'utf8');

// Extract the array name to determine ID prefix
const arrayNameMatch = content.match(/export const (\w+): .*? = \[/);
if (!arrayNameMatch) {
    console.error('Could not find array declaration.');
    process.exit(1);
}
const arrayName = arrayNameMatch[1];

const lines = content.split('\n');
let asinLineIndex = -1;

// Find the line with the ASIN
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(`"${asinToRemove}"`) || lines[i].includes(`'${asinToRemove}'`)) {
        asinLineIndex = i;
        break;
    }
}

if (asinLineIndex !== -1) {
    // Search backwards for the start of the object
    let objectStartIndex = -1;
    for (let i = asinLineIndex; i >= 0; i--) {
        // We look for a line that is just "    {" or similar indentation
        if (lines[i].trim() === '{') {
            objectStartIndex = i;
            break;
        }
    }

    // Search forwards for the end of the object
    let objectEndIndex = -1;
    for (let i = asinLineIndex; i < lines.length; i++) {
        if (lines[i].trim() === '},' || lines[i].trim() === '}') {
            objectEndIndex = i;
            break;
        }
    }

    if (objectStartIndex !== -1 && objectEndIndex !== -1) {
        // Remove the lines
        lines.splice(objectStartIndex, objectEndIndex - objectStartIndex + 1);
        console.log(`Removed product with ASIN ${asinToRemove}`);

        // Re-index
        let currentId = 1;
        const idPrefix = arrayName === 'tshirts' ? 'tshirt' : 'prod';

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            // Match id: "prefix-number"
            const idRegex = new RegExp(`id: "${idPrefix}-\\d+"`);
            if (line.match(idRegex)) {
                lines[i] = line.replace(idRegex, `id: "${idPrefix}-${currentId}"`);
                currentId++;
            }
        }

        fs.writeFileSync(absolutePath, lines.join('\n'));
        console.log(`Re-indexed ${currentId - 1} products.`);

    } else {
        console.error('Could not find object boundaries.');
    }
} else {
    console.log('Product not found.');
}
