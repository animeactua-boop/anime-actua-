import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import archiver from 'archiver';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = __dirname;
const outDir = path.join(projectRoot, 'out');
const zipFilePath = path.join(projectRoot, 'deploy.zip');

console.log('🚀 Starting Zip process...');

// Check for "out" directory
if (!fs.existsSync(outDir)) {
    console.error('❌ "out" directory not found!');
    process.exit(1);
}

// Zip the content
console.log('🤐 Zipping "out" folder...');
const output = fs.createWriteStream(zipFilePath);
const archive = archiver('zip', {
    zlib: { level: 9 } // Sets the compression level.
});

output.on('close', function () {
    console.log(archive.pointer() + ' total bytes');
    console.log('✅ Zip complete!');
});

archive.on('error', function (err) {
    throw err;
});

archive.pipe(output);
archive.directory(outDir, false);
archive.finalize();
