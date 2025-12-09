import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const projectDir = process.cwd();
const articlesDir = path.join(projectDir, 'data/articles');
const fileNames = fs.readdirSync(articlesDir);

const categoryImages: Record<string, string> = {
    'Manga': '/images/defaults/category_manga.png',
    'News': '/images/defaults/category_news.png',
    'Recommendations': '/images/defaults/category_recommendations.png',
    'Rankings': '/images/defaults/category_recommendations.png',
    'Ranking': '/images/defaults/category_recommendations.png',
    'Guide': '/images/defaults/category_guide.png',
    'Analysis': '/images/defaults/category_analysis.png',
    'Deep Dive': '/images/defaults/category_analysis.png',
    'Character Analysis': '/images/defaults/category_analysis.png',
    'Characters': '/images/defaults/category_analysis.png',
    'Genre': '/images/defaults/category_analysis.png',
    'Review': '/images/defaults/category_review.png',
    'Community': '/images/defaults/category_community.png',
    'Retro': '/images/defaults/category_community.png',
    'Uncategorized': '/images/defaults/category_community.png'
};

let updatedCount = 0;

fileNames.forEach(fileName => {
    if (!fileName.endsWith('.md')) return;

    const mdPath = path.join(articlesDir, fileName);
    const content = fs.readFileSync(mdPath, 'utf8');
    const matterResult = matter(content);

    // Check if image is a placeholder
    const currentImage = matterResult.data.imageUrl;
    if (!currentImage || currentImage.includes('placehold.co')) {
        const category = matterResult.data.category || 'Uncategorized';
        const newImage = categoryImages[category] || categoryImages['Uncategorized'];

        // Update frontmatter using a more robust regex
        const newContent = content.replace(
            /^imageUrl:\s*["'].*?["']/m,
            `imageUrl: "${newImage}"`
        );
        fs.writeFileSync(mdPath, newContent);
        console.log(`Updated ${fileName} -> ${newImage}`);
        updatedCount++;
    }
});

console.log(`\nTotal remaining articles updated: ${updatedCount}`);
