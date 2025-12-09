import fs from 'fs';
import path from 'path';

const artifactsDir = 'C:\\Users\\Sara\\.gemini\\antigravity\\brain\\01343d65-09bc-401e-a838-726d206db22d';
const projectDir = process.cwd();
const articlesDir = path.join(projectDir, 'data/articles');
const targetDir = path.join(projectDir, 'public/images/articles');
const defaultsDir = path.join(projectDir, 'public/images/defaults');

const batch1 = [
    { slug: 'best-isekai-anime', source: path.join(artifactsDir, 'best_isekai_anime_v2_1764507482019.png') },
    { slug: 'best-anime-2025', source: path.join(artifactsDir, 'best_anime_2025_1764504585691.png') },
    { slug: 'best-manga-2025', source: path.join(artifactsDir, 'best_manga_2025_1764504603085.png') },
    { slug: 'anime-memes', source: path.join(artifactsDir, 'anime_memes_1764504622752.png') },
    { slug: 'solo-leveling-anime', source: path.join(artifactsDir, 'solo_leveling_anime_1764504640670.png') },
    { slug: 'one-piece-gear-5', source: path.join(artifactsDir, 'one_piece_gear_5_1764504657215.png') },
    { slug: 'where-to-watch-anime-legally', source: path.join(defaultsDir, 'category_guide.png') },
    { slug: 'zoro-vs-mihawk', source: path.join(defaultsDir, 'category_analysis.png') },
    { slug: 'jujutsu-kaisen-season-3', source: path.join(defaultsDir, 'category_news.png') },
    { slug: 'demon-slayer-sword-colors-meaning', source: path.join(defaultsDir, 'category_analysis.png') }
];

batch1.forEach(item => {
    const destPath = path.join(targetDir, `${item.slug}.png`);

    // Copy image
    try {
        fs.copyFileSync(item.source, destPath);
        console.log(`Copied image for ${item.slug}`);
    } catch (e) {
        console.error(`Failed to copy image for ${item.slug}:`, e);
    }

    // Update markdown
    const mdPath = path.join(articlesDir, `${item.slug}.md`);
    if (fs.existsSync(mdPath)) {
        let content = fs.readFileSync(mdPath, 'utf8');
        content = content.replace(/imageUrl: ".*?"/, `imageUrl: "/images/articles/${item.slug}.png"`);
        fs.writeFileSync(mdPath, content);
        console.log(`Updated markdown for ${item.slug}`);
    } else {
        console.error(`Markdown file not found: ${mdPath}`);
    }
});
