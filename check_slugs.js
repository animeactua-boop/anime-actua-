const fs = require('fs');
const path = require('path');

// We can't easily import TS files in Node without compilation, so we'll use regex to find empty slugs.
// Or we can just read the file content and look for "slug": "" or slug: ""

const dataDir = path.join(__dirname, 'data');
const files = fs.readdirSync(dataDir);

files.forEach(file => {
    if (!file.endsWith('.ts')) return;

    const content = fs.readFileSync(path.join(dataDir, file), 'utf8');

    // Look for empty slugs
    const emptySlugRegex = /slug:\s*['"]['"]/g;
    const matches = content.match(emptySlugRegex);

    if (matches) {
        console.log(`Found ${matches.length} empty slugs in ${file}`);
    } else {
        console.log(`No empty slugs found in ${file}`);
    }

    // Also check for "slug": "" (JSON style if any)
    const emptySlugJsonRegex = /"slug":\s*""/g;
    const matchesJson = content.match(emptySlugJsonRegex);
    if (matchesJson) {
        console.log(`Found ${matchesJson.length} empty JSON slugs in ${file}`);
    }
});
