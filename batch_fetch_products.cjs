const https = require('https');
const fs = require('fs');

const urls = [
    'https://www.amazon.com/s?k=TSHIRT+ANIME&s=exact-aware-popularity-rank&crid=O6BD0DUXOSKW&qid=1764621966&sprefix=tshirt+anime%2Caps%2C364&ref=sr_st_exact-aware-popularity-rank&ds=v1%3Anzy2ZcGZupUlZuLAgyBaDICqeqfxWgPaCvtZqs2m8iE',
    'https://www.amazon.com/s?k=TSHIRT+ANIME&s=exact-aware-popularity-rank&page=2&xpid=cFm5kVyu5-m64&crid=O6BD0DUXOSKW&qid=1764621971&sprefix=tshirt+anime%2Caps%2C364&ref=sr_pg_2',
    'https://www.amazon.com/s?k=TSHIRT+ANIME&s=exact-aware-popularity-rank&page=3&crid=O6BD0DUXOSKW&qid=1764622640&sprefix=tshirt+anime%2Caps%2C364&xpid=cFm5kVyu5-m64&ref=sr_pg_3',
    'https://www.amazon.com/s?k=TSHIRT+ANIME&s=exact-aware-popularity-rank&page=4&crid=O6BD0DUXOSKW&qid=1764622741&sprefix=tshirt+anime%2Caps%2C364&xpid=cFm5kVyu5-m64&ref=sr_pg_4',
    'https://www.amazon.com/s?k=TSHIRT+ANIME&s=exact-aware-popularity-rank&page=5&crid=O6BD0DUXOSKW&qid=1764622751&sprefix=tshirt+anime%2Caps%2C364&xpid=cFm5kVyu5-m64&ref=sr_pg_5',
    'https://www.amazon.com/s?k=TSHIRT+ANIME&s=exact-aware-popularity-rank&page=6&crid=O6BD0DUXOSKW&qid=1764622763&sprefix=tshirt+anime%2Caps%2C364&xpid=cFm5kVyu5-m64&ref=sr_pg_6',
    'https://www.amazon.com/s?k=TSHIRT+ANIME&s=exact-aware-popularity-rank&page=7&crid=O6BD0DUXOSKW&qid=1764622779&sprefix=tshirt+anime%2Caps%2C364&xpid=cFm5kVyu5-m64&ref=sr_pg_7'
];

const allProducts = [];

const fetchPage = (url) => {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5'
            }
        };

        https.get(url, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
};

const parseHtml = (html) => {
    const parts = html.split('data-asin="');
    const products = [];

    for (let i = 1; i < parts.length && products.length < 10; i++) {
        const part = parts[i];
        const asinMatch = part.match(/^(.*?)"/);
        const asin = asinMatch ? asinMatch[1] : null;

        if (!asin || asin.length !== 10) continue;

        const imgMatch = part.match(/<img.*?src="(https:\/\/m\.media-amazon\.com\/images\/I\/.*?\.jpg)".*?alt="(.*?)"/);

        let imgUrl = null;
        let title = 'Unknown Title';

        if (imgMatch) {
            imgUrl = imgMatch[1];
            title = imgMatch[2];
        } else {
            const srcMatch = part.match(/src="(https:\/\/m\.media-amazon\.com\/images\/I\/.*?\.jpg)"/);
            if (srcMatch) imgUrl = srcMatch[1];

            const titleMatch = part.match(/<span class=".*?a-text-normal.*?">(.*?)<\/span>/);
            if (titleMatch) title = titleMatch[1];
        }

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
    return products;
};

const run = async () => {
    for (let i = 0; i < urls.length; i++) {
        console.log(`Fetching page ${i + 4}...`);
        try {
            const html = await fetchPage(urls[i]);
            const products = parseHtml(html);
            console.log(`Found ${products.length} products on page ${i + 4}`);
            allProducts.push(...products);
            // Wait a bit to be nice
            await new Promise(r => setTimeout(r, 1000));
        } catch (e) {
            console.error(`Error fetching page ${i + 4}:`, e);
        }
    }

    fs.writeFileSync('products_batch_tshirts_1_7.json', JSON.stringify(allProducts, null, 2));
    console.log(`Saved ${allProducts.length} total products to products_batch_tshirts_1_7.json`);
};

run();
