import { products } from './data/products';

console.log('Checking products for empty slugs...');
let found = false;
products.forEach(p => {
    if (!p.slug || p.slug.trim() === '') {
        console.error('Found empty slug:', p.id, p.title);
        found = true;
    }
    if (p.slug === 'index') {
        console.error('Found index slug:', p.id, p.title);
        found = true;
    }
});

if (!found) {
    console.log('No empty or index slugs found.');
}
