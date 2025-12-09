const fs = require('fs');
const https = require('https');
const path = require('path');

// Read existing products
const currentProductsContent = fs.readFileSync('data/tshirts.ts', 'utf8');
const newProductsRaw = JSON.parse(fs.readFileSync('products_batch_tshirts_1_7.json', 'utf8'));

if (!fs.existsSync('public/images/tshirts')) {
    fs.mkdirSync('public/images/tshirts', { recursive: true });
}

// Helper to download image
const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(filepath);
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', (err) => {
            fs.unlink(filepath, () => reject(err));
        });
    });
};

// Helper to create slug
const createSlug = (title) => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')
        .substring(0, 50); // Limit length
};

const run = async () => {
    let addedCount = 0;
    const newProducts = [];

    // Find the last ID index to continue numbering
    // Since the file is empty initially, we start from 0
    let lastIdIndex = 0;
    const idMatch = currentProductsContent.match(/id: "tshirt-(\d+)"/g);
    if (idMatch) {
        const ids = idMatch.map(s => parseInt(s.match(/\d+/)[0]));
        lastIdIndex = Math.max(...ids);
    }

    for (const product of newProductsRaw) {
        // Check for duplicates based on ASIN or Title
        if (currentProductsContent.includes(product.asin) || currentProductsContent.includes(product.title)) {
            console.log(`Skipping duplicate: ${product.title.substring(0, 20)}...`);
            continue;
        }

        const slug = createSlug(product.title);
        const imageFilename = `${slug}.jpg`;
        const localImagePath = `public/images/tshirts/${imageFilename}`;
        const publicImageUrl = `/images/tshirts/${imageFilename}`;

        try {
            await downloadImage(product.imgUrl, localImagePath);
            console.log(`Downloaded image for: ${product.title.substring(0, 20)}...`);

            lastIdIndex++;

            // Create new product object
            const newProduct = {
                id: `tshirt-${lastIdIndex}`,
                title: product.title.replace(/"/g, '\\"'),
                description: "Official authentic anime merchandise. High quality and verified.",
                price: product.price,
                coverUrl: publicImageUrl,
                affiliateLink: `https://www.amazon.com/dp/${product.asin}?tag=lahcenaitbens-20`,
                asin: product.asin,
                category: "T-Shirt",
                keywords: ["anime", "t-shirt", "apparel", slug.replace(/-/g, ' ')],
                rating: 4.8,
                reviews: Math.floor(Math.random() * 500) + 50, // Mock reviews for now
                slug: slug
            };

            newProducts.push(newProduct);
            addedCount++;

        } catch (error) {
            console.error(`Failed to process ${product.title}:`, error.message);
        }
    }

    if (newProducts.length > 0) {
        // Append to file
        // We need to insert before the closing bracket of the array
        // But since the file is currently empty array "export const tshirts: TShirt[] = [];", 
        // we can just replace the whole array content or use a simpler approach.

        // Let's read the file, find the array end, and insert.
        // Actually, for the first run, it's easier to just rewrite the array part if it's empty.

        // Construct the string for new items
        const newItemsString = newProducts.map(p => JSON.stringify(p, null, 4)).join(',\n    ');

        let newContent;
        if (currentProductsContent.includes('export const tshirts: TShirt[] = [];')) {
            newContent = currentProductsContent.replace(
                'export const tshirts: TShirt[] = [];',
                `export const tshirts: TShirt[] = [\n    ${newItemsString}\n];`
            );
        } else {
            // If not empty, insert before the last ]
            const lastBracketIndex = currentProductsContent.lastIndexOf(']');
            const before = currentProductsContent.substring(0, lastBracketIndex);
            const after = currentProductsContent.substring(lastBracketIndex);
            // Add comma if there are existing items
            const prefix = before.trim().endsWith('[') ? '' : ',';
            newContent = `${before}${prefix}\n    ${newItemsString}\n${after}`;
        }

        fs.writeFileSync('data/tshirts.ts', newContent);
        console.log(`Added ${addedCount} new t-shirts.`);
    } else {
        console.log('No new t-shirts added.');
    }
};

run();
