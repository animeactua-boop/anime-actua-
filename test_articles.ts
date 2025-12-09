import { getAllArticles, getArticleBySlug } from './lib/articles';

console.log("Testing getAllArticles...");
const articles = getAllArticles();
console.log(`Found ${articles.length} articles.`);

if (articles.length > 0) {
    console.log("First article slug:", articles[0].slug);
}

console.log("\nTesting getArticleBySlug('jujutsu-kaisen-season-3')...");
const article = getArticleBySlug('jujutsu-kaisen-season-3');

if (article) {
    console.log("Article found!");
    console.log("Title:", article.title);
    console.log("Content length:", article.content.length);
} else {
    console.error("Article NOT found!");
}
