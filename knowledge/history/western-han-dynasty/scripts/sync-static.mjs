import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const targetAssetsDir = path.join(rootDir, 'assets');

const builtHtmlPath = path.join(distDir, 'app.html');
const targetHtmlPath = path.join(rootDir, 'index.html');

if (!fs.existsSync(builtHtmlPath)) {
  console.error('Build output app.html not found in dist/');
  process.exit(1);
}

const version = '20261204';
let html = fs.readFileSync(builtHtmlPath, 'utf-8');
html = html
  .replace('./assets/css/han-app.css', `./assets/css/han-app.css?v=${version}`)
  .replace('./assets/js/han-app.js', `./assets/js/han-app.js?v=${version}`);

fs.writeFileSync(targetHtmlPath, html, 'utf-8');

if (fs.existsSync(targetAssetsDir)) {
  fs.rmSync(targetAssetsDir, { recursive: true, force: true });
}

fs.cpSync(path.join(distDir, 'assets'), targetAssetsDir, { recursive: true });
console.log('Synced static build to index.html and assets/');
