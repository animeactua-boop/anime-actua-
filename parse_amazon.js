const fs = require('fs');
const html = fs.readFileSync('amazon_results.html', 'utf8');

const parts = html.split('data-asin="');
const products = [];

for (let i = 1; i < parts.length && products.length < 10; i++) {
    const part = parts[i];
    const asinMatch = part.match(/^(.*?)"/);
    const asin = asinMatch ? asinMatch[1] : null;

    if (!asin || asin.length !== 10) continue;

    // Title
    const titleMatch = part.match(/<span class="a-size-base-plus a-color-base a-text-normal">(.*?)<\/span>/) ||
        part.match(/<span class="a-text-normal">(.*?)<\/span>/);
    const title = titleMatch ? titleMatch[1] : 'Unknown Title';

    // Image
    const imgMatch = part.match(/src="(https:\/\/m\.media-amazon\.com\/images\/I\/.*?\.jpg)"/);
    const imgUrl = imgMatch ? imgMatch[1] : null;

    // Price
    const priceMatch = part.match(/<span class="a-offscreen">\$(.*?)<\/span>/);
    const price = priceMatch ? '$' + priceMatch[1] : '$25.00';

    if (asin && title && imgUrl) {
        products.push({
            asin,
            title: title.replace(/&quot;/g, '"').replace(/&#x27;/g, "'"),
            imgUrl,
            price,
            slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 50)
        });
    }
}

console.log(JSON.stringify(products, null, 2));
