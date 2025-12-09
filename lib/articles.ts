import { articles, Article } from '@/data/articles';

export type { Article };

export function getAllArticles(): Article[] {
    // Sort articles by date descending
    return [...articles].sort((a, b) => {
        if (a.date < b.date) {
            return 1;
        } else {
            return -1;
        }
    });
}

export function getArticleBySlug(slug: string): Article | undefined {
    return articles.find((article) => article.slug === slug);
}
