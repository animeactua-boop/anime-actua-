const fs = require('fs');
const path = require('path');

const filePath = 'c:/Users/Sara/Desktop/Projects/anime-actua/.next/server/app/blog/page.js';
const outputPath = 'c:/Users/Sara/Desktop/Projects/anime-actua/data/articles_recovered.ts';

try {
    const content = fs.readFileSync(filePath, 'utf8');

    // Look for the module definition
    const startMarker = '/***/ "(rsc)/./data/articles.ts":';
    const startPos = content.indexOf(startMarker);

    if (startPos === -1) {
        console.error("Could not find module start");
        process.exit(1);
    }

    // Find the eval start
    const evalStartMarker = 'eval("';
    const evalPos = content.indexOf(evalStartMarker, startPos);

    if (evalPos === -1) {
        console.error("Could not find eval start");
        process.exit(1);
    }

    // Extract the string inside eval("...")
    // It ends with ");
    // We need to parse the string literal.

    // Skip `eval("`
    const chunkStart = evalPos + 5;
    const chunk = content.substring(chunkStart);

    // Find the end of the string literal
    // We look for `");` but check for escaping
    let endPos = -1;
    for (let i = 0; i < chunk.length; i++) {
        if (chunk[i] === '"' && chunk.substring(i + 1, i + 3) === ');') {
            // Check for escaping
            let escapes = 0;
            for (let j = i - 1; j >= 0; j--) {
                if (chunk[j] === '\\') {
                    escapes++;
                } else {
                    break;
                }
            }
            if (escapes % 2 === 0) {
                endPos = i;
                break;
            }
        }
    }

    if (endPos === -1) {
        console.error("Could not find eval end");
        process.exit(1);
    }

    const extractedCodeEscaped = chunk.substring(0, endPos);

    // Unescape the string
    // JSON.parse(`"${extractedCodeEscaped}"`) might work if it's a valid JSON string content
    // But it might contain newlines as `\n` which JSON.parse handles.
    // However, it might contain other things.
    // Let's try JSON.parse wrapped in quotes.

    let decodedCode;
    try {
        decodedCode = JSON.parse(`"${extractedCodeEscaped}"`);
    } catch (e) {
        console.error("JSON parse failed, trying manual unescape");
        // Manual unescape if JSON parse fails (e.g. if it has unescaped chars that JSON doesn't like)
        // But webpack eval strings are usually valid JSON strings.
        // Wait, if the content has `"` inside, it is escaped as `\"`.
        // If it has newlines, it is `\n`.
        decodedCode = extractedCodeEscaped
            .replace(/\\"/g, '"')
            .replace(/\\n/g, '\n')
            .replace(/\\r/g, '\r')
            .replace(/\\\\/g, '\\'); // Unescape backslashes last
    }

    fs.writeFileSync(outputPath, decodedCode, 'utf8');
    console.log(`Recovered code written to ${outputPath}`);

} catch (err) {
    console.error(err);
    process.exit(1);
}
