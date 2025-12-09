const fs = require('fs');
const html = fs.readFileSync('amazon_results_page3.html', 'utf8');

const parts = html.split('data-asin="');
const products = [];

for (let i = 1; i < parts.length && products.length < 10; i++) {
    const part = parts[i];
    const asinMatch = part.match(/^(.*?)"/);
    const asin = asinMatch ? asinMatch[1] : null;

    if (!asin || asin.length !== 10) continue;

    // Image & Title from Image Alt
    // Look for img tag with src and alt
    const imgMatch = part.match(/<img.*?src="(https:\/\/m\.media-amazon\.com\/images\/I\/.*?\.jpg)".*?alt="(.*?)"/);

    let imgUrl = null;
    let title = 'Unknown Title';

    if (imgMatch) {
        imgUrl = imgMatch[1];
        title = imgMatch[2];
    } else {
        // Fallback: try to find src and title separately
        const srcMatch = part.match(/src="(https:\/\/m\.media-amazon\.com\/images\/I\/.*?\.jpg)"/);
        if (srcMatch) imgUrl = srcMatch[1];

        const titleMatch = part.match(/<span class=".*?a-text-normal.*?">(.*?)<\/span>/);
        if (titleMatch) title = titleMatch[1];
    }

    // Price
    const priceMatch = part.match(/<span class="a-offscreen">\$(.*?)<\/span>/);
    const price = priceMatch ? '$' + priceMatch[1] : '$25.00';

    if (asin && imgUrl) {
        products.push({
            asin,
            title: title.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").substring(0, 100),
            imgUrl,
            price,
            slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 50)
        });
    }
}

fs.writeFileSync('products_page3.json', JSON.stringify(products, null, 2));
console.log('Saved ' + products.length + ' products to products_page3.json');
