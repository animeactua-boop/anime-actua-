const fs = require('fs');
const path = require('path');

// Helper to slugify text
function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start
        .replace(/-+$/, '');            // Trim - from end
}

const showsFilePath = path.join(__dirname, 'data', 'shows.ts');

try {
    let content = fs.readFileSync(showsFilePath, 'utf8');

    // Regex to find the shows array
    const showsArrayRegex = /export const shows: Show\[\] = \[([\s\S]*?)\];/;
    const match = content.match(showsArrayRegex);

    if (!match) {
        console.error('Could not find shows array in data/shows.ts');
        process.exit(1);
    }

    const showsContent = match[1];

    // We need to parse this manually because it's TS, not JSON. 
    // However, since the format is consistent, we can iterate through objects.
    // A safer way for this specific task might be to read the file, parse the objects (if they are valid JS), add slug, and write back.
    // But since it's a TS file with imports/types, we can't just require it easily without compilation.

    // Let's try a regex replacement approach which is safer for preserving file structure.
    // We will look for "title": "..." and insert "slug": "..." after it.

    const updatedContent = content.replace(/"title":\s*"(.*?)"/g, (match, title) => {
        const slug = slugify(title);
        return `"title": "${title}",\n        "slug": "${slug}"`;
    });

    // Also need to update the interface
    const updatedInterfaceContent = updatedContent.replace(
        /    title: string;/,
        '    title: string;\n    slug: string;'
    );

    fs.writeFileSync(showsFilePath, updatedInterfaceContent, 'utf8');
    console.log('Successfully added slugs to data/shows.ts');

} catch (error) {
    console.error('Error processing file:', error);
}
