const fs = require('fs');

const filePath = 'data/products.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Extract the array part
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
if (!match) {
    console.error('Could not find products array');
    process.exit(1);
}

const productsArrayStr = match[1];
// We need to make it valid JSON to parse it. 
// The file is TS, so keys might not be quoted, but in our generated file they usually are.
// Let's try to evaluate it as JS.
const products = eval(productsArrayStr);

const adultKeywords = ['adult', '18+', 'hentai', 'erotic', 'uncensored', 'sex', 'nude', 'naked'];
const ebookKeywords = ['kindle', 'ebook', 'digital edition', 'pdf', 'epub'];

const filteredProducts = products.filter(p => {
    const text = (p.title + ' ' + p.description + ' ' + (p.keywords || []).join(' ')).toLowerCase();

    const isAdult = adultKeywords.some(k => text.includes(k));
    const isEbook = ebookKeywords.some(k => text.includes(k));

    if (isAdult) console.log(`Removing Adult item: ${p.title}`);
    if (isEbook) console.log(`Removing Ebook item: ${p.title}`);

    return !isAdult && !isEbook;
});

// Re-index
filteredProducts.forEach((p, index) => {
    p.id = `prod-${index + 1}`;
});

// Reconstruct file content
const newArrayStr = JSON.stringify(filteredProducts, null, 4);
// The JSON.stringify will quote keys, which is fine for TS.
// We need to preserve the imports and interface definition.

const header = content.substring(0, match.index);
const newContent = header + `export const products: Product[] = ${newArrayStr};\n`;

fs.writeFileSync(filePath, newContent);
console.log(`Removed ${products.length - filteredProducts.length} items. Remaining: ${filteredProducts.length}`);
