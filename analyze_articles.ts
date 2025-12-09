import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const articlesDirectory = path.join(process.cwd(), 'data/articles');
const fileNames = fs.readdirSync(articlesDirectory);

const categories: Record<string, number> = {};
let placeholderCount = 0;

fileNames.forEach((fileName) => {
    if (!fileName.endsWith('.md')) return;

    const fullPath = path.join(articlesDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    const category = matterResult.data.category || 'Uncategorized';
    if (!categories[category]) {
        categories[category] = 0;
    }
    categories[category]++;

    if (matterResult.data.imageUrl && matterResult.data.imageUrl.includes('placehold.co')) {
        placeholderCount++;
    }
});

console.log('Total Articles:', fileNames.length);
console.log('Articles with Placeholders:', placeholderCount);
console.log('Categories:', JSON.stringify(categories, null, 2));
