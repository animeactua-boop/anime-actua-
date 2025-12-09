import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const articlesDirectory = path.join(process.cwd(), 'data/articles');
const fileNames = fs.readdirSync(articlesDirectory);

const categoryImages: Record<string, string> = {
    'Manga': '/images/defaults/category_manga.png',
    'News': '/images/defaults/category_news.png',
    'Recommendations': '/images/defaults/category_recommendations.png',
    'Rankings': '/images/defaults/category_recommendations.png',
    'Ranking': '/images/defaults/category_recommendations.png',
    'Guide': '/images/defaults/category_guide.png',
    'Analysis': '/images/defaults/category_analysis.png',
    'Deep Dive': '/images/defaults/category_analysis.png',
    'Characters': '/images/defaults/category_analysis.png',
    'Genre': '/images/defaults/category_analysis.png',
    'Review': '/images/defaults/category_review.png',
    'Community': '/images/defaults/category_community.png',
    'Retro': '/images/defaults/category_community.png',
    'Uncategorized': '/images/defaults/category_community.png'
};

let updatedCount = 0;

fileNames.forEach((fileName) => {
    if (!fileName.endsWith('.md')) return;

    const fullPath = path.join(articlesDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    // Check if image is a placeholder or missing
    const currentImage = matterResult.data.imageUrl;
    if (!currentImage || currentImage.includes('placehold.co')) {
        const category = matterResult.data.category || 'Uncategorized';
        const newImage = categoryImages[category] || categoryImages['Uncategorized'];

        // Update frontmatter
        const newContent = fileContents.replace(
            /imageUrl: ".*?"/,
            `imageUrl: "${newImage}"`
        );

        fs.writeFileSync(fullPath, newContent);
        console.log(`Updated ${fileName} -> ${newImage}`);
        updatedCount++;
    }
});

console.log(`\nTotal articles updated: ${updatedCount}`);
