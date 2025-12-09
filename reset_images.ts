import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const articlesDirectory = path.join(process.cwd(), 'data/articles');
const fileNames = fs.readdirSync(articlesDirectory);

let updatedCount = 0;

fileNames.forEach((fileName) => {
    if (!fileName.endsWith('.md')) return;

    const fullPath = path.join(articlesDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    const title = matterResult.data.title || 'Article';
    const encodedTitle = encodeURIComponent(title).replace(/%20/g, '+');
    const placeholderUrl = `https://placehold.co/600x400/1e293b/ef4444?text=${encodedTitle}`;

    // Update frontmatter
    const newContent = fileContents.replace(
        /imageUrl: ".*?"/,
        `imageUrl: "${placeholderUrl}"`
    );

    fs.writeFileSync(fullPath, newContent);
    updatedCount++;
});

console.log(`Reset ${updatedCount} articles to placeholders.`);
