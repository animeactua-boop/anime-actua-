import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import archiver from 'archiver';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = __dirname;
const outDir = path.join(projectRoot, 'out');
const zipFilePath = path.join(projectRoot, 'deploy.zip');

console.log('🚀 Starting Static Export preparation...');

// 1. Run Build
console.log('📦 Running npm run build...');
try {
    execSync('npm run build', { stdio: 'inherit', cwd: projectRoot });
} catch (error) {
    console.error('❌ Build failed!');
    process.exit(1);
}

// 2. Check for "out" directory
console.log('📂 Checking for "out" directory...');
if (!fs.existsSync(outDir)) {
    console.error('❌ "out" directory not found! Ensure "output: \'export\'" is in next.config.js');
    process.exit(1);
}

// 3. Zip the content
console.log('🤐 Zipping "out" folder...');
const output = fs.createWriteStream(zipFilePath);
const archive = archiver('zip', {
    zlib: { level: 9 } // Sets the compression level.
});

output.on('close', function () {
    console.log(archive.pointer() + ' total bytes');
    console.log('✅ Deployment preparation complete!');
    console.log(`👉 Upload "${zipFilePath}" to "public_html" on Hostinger and EXTRACT it.`);
});

archive.on('warning', function (err) {
    if (err.code === 'ENOENT') {
        console.warn(err);
    } else {
        throw err;
    }
});

archive.on('error', function (err) {
    throw err;
});

archive.pipe(output);
archive.directory(outDir, false);
archive.finalize();
