const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'app', 'shows', 'page.tsx');

try {
    let content = fs.readFileSync(filePath, 'utf8');

    // Extract the SHOWS array content
    const startMarker = 'const SHOWS: Show[] = [';
    const endMarker = '];';
    const startIndex = content.indexOf(startMarker);
    const endIndex = content.lastIndexOf(endMarker);

    if (startIndex === -1 || endIndex === -1) {
        console.error("Could not find SHOWS array");
        process.exit(1);
    }

    const arrayContent = content.substring(startIndex + startMarker.length, endIndex);

    // We need to parse this. It's not strict JSON (keys aren't quoted sometimes, or single quotes).
    // But looking at the file, keys ARE quoted.
    // However, splitting by `},` is the safest regex-free way for this specific file structure.

    const objects = arrayContent.split('    },');
    const cleanedObjects = [];
    let removedCount = 0;
    let keptCount = 0;

    for (let i = 0; i < objects.length; i++) {
        let objStr = objects[i];
        if (!objStr.trim()) continue;

        // Re-add closing brace if missing
        if (!objStr.trim().endsWith('}')) {
            objStr += '    }';
        }

        // Check for tags
        if (objStr.includes('"Ecchi"') || objStr.includes('"Romance"') || objStr.includes('"Harem"')) {
            removedCount++;
            continue;
        }

        // Fix image
        const titleMatch = objStr.match(/"title": "(.*?)",/);
        if (titleMatch) {
            const title = titleMatch[1];
            const safeTitle = title.replace(/ /g, '+').replace(/[:?]/g, '');
            const newImage = `https://placehold.co/600x800/1e293b/ef4444?text=${safeTitle}`;

            objStr = objStr.replace(/"image": ".*?",/, `"image": "${newImage}",`);
        }

        cleanedObjects.push(objStr);
        keptCount++;
    }

    const newArrayContent = cleanedObjects.join(',\n');
    const newContent = content.substring(0, startIndex + startMarker.length) + '\n' + newArrayContent + '\n' + content.substring(endIndex);

    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Removed ${removedCount} shows. Kept ${keptCount} shows.`);

} catch (err) {
    console.error(err);
}
