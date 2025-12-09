import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const articlesDirectory = path.join(process.cwd(), 'data/articles');
const fileNames = fs.readdirSync(articlesDirectory);

const allArticlesData = fileNames.map((fileName) => {
    const fullPath = path.join(articlesDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    return {
        fileName,
        slug: fileName.replace(/\.md$/, ''),
        title: matterResult.data.title,
        date: matterResult.data.date,
        excerpt: matterResult.data.excerpt
    };
});

const sortedArticles = allArticlesData.sort((a, b) => {
    if (a.date < b.date) return 1;
    else return -1;
});

console.log(JSON.stringify(sortedArticles.slice(0, 5), null, 2));
