const fs = require('fs');
const https = require('https');

const products = JSON.parse(fs.readFileSync('products_clean.json', 'utf8'));
const newProducts = [];

if (!fs.existsSync('public/images/products')) {
    fs.mkdirSync('public/images/products', { recursive: true });
}

let completed = 0;

products.forEach((p, index) => {
    const slug = p.slug;
    const imagePath = 'public/images/products/' + slug + '.jpg';

    // Download image
    const file = fs.createWriteStream(imagePath);
    https.get(p.imgUrl, (res) => {
        res.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log('Downloaded ' + slug);
        });
    }).on('error', (err) => {
        console.log('Error downloading ' + slug);
    });

    // Create product entry
    newProducts.push({
        id: 'prod-' + (index + 1),
        title: p.title,
        description: 'Official authentic anime merchandise. High quality and verified.',
        price: p.price,
        coverUrl: '/images/products/' + slug + '.jpg',
        affiliateLink: 'https://www.amazon.com/dp/' + p.asin + '?tag=lahcenaitbens-20',
        asin: p.asin,
        category: 'Collectible',
        keywords: ['anime', 'merch', 'collectible', p.slug.replace(/-/g, ' ')],
        rating: 4.8,
        reviews: 100 + Math.floor(Math.random() * 1000),
        slug: slug
    });
});

const tsContent = `export interface Product {
    id: string;
    title: string;
    description: string;
    price: string;
    coverUrl: string;
    affiliateLink: string;
    category: 'Figure' | 'Apparel' | 'Accessory' | 'Home' | 'Collectible';
    keywords: string[];
    rating?: number;
    reviews?: number;
    asin?: string;
    slug: string;
}

export const createAffiliateLink = (asin: string) => {
    return \`https://www.amazon.com/dp/\${asin}?tag=lahcenaitbens-20\`;
};

export const products: Product[] = ` + JSON.stringify(newProducts, null, 4) + `;`;

fs.writeFileSync('data/products.ts', tsContent);
console.log('Updated data/products.ts');
