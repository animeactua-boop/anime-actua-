import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const articlesDirectory = path.join(process.cwd(), 'data/articles');
const fileNames = fs.readdirSync(articlesDirectory);

const articles = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
        const fullPath = path.join(articlesDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const matterResult = matter(fileContents);
        return {
            fileName,
            date: matterResult.data.date || '1970-01-01',
            title: matterResult.data.title,
            slug: fileName.replace('.md', ''),
            category: matterResult.data.category
        };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(10, 20);

console.log(JSON.stringify(articles, null, 2));
