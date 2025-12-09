import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const projectDir = process.cwd();
const articlesDir = path.join(projectDir, 'data/articles');
const defaultsDir = path.join(projectDir, 'public/images/defaults');

// Batch 2 articles (11-20) - Corrected filenames
const batch2 = [
    'vegeta-ultra-ego',
    'underrated-manga',
    'top-selling-manga',
    'top-manga-of-all-time',
    'top-anime-of-all-time',
    'tokyo-revengers-season-3',
    'tokyo-revengers-manga',
    'tanjiro-13th-form',
    'sukuna-king-of-curses',
    'solo-leveling-manga'
];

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

batch2.forEach(slug => {
    const mdPath = path.join(articlesDir, `${slug}.md`);
    if (fs.existsSync(mdPath)) {
        const content = fs.readFileSync(mdPath, 'utf8');
        const matterResult = matter(content);
        const category = matterResult.data.category || 'Uncategorized';
        const newImage = categoryImages[category] || categoryImages['Uncategorized'];

        const newContent = content.replace(/imageUrl: ".*?"/, `imageUrl: "${newImage}"`);
        fs.writeFileSync(mdPath, newContent);
        console.log(`Updated ${slug} -> ${newImage}`);
    } else {
        console.error(`Markdown file not found: ${mdPath}`);
    }
});
