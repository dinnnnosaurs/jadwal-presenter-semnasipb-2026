import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = ['index.html', 'styles.css', 'app.js', 'desktop.js', 'model.js', 'manifest.webmanifest', 'icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
const hash = createHash('sha256');
for (const asset of assets) { hash.update(asset); hash.update(await readFile(path.join(root, asset))); }
const template = await readFile(path.join(root, 'scripts/sw-template.js'), 'utf8');
hash.update(template);
const version = hash.digest('hex').slice(0, 20);
const output = template.replace('__CACHE_VERSION__', version).replace('__ASSET_LIST__', JSON.stringify(assets.map(name => './' + name)));
const target = path.join(root, 'sw.js');
if (process.argv.includes('--check')) {
  if (await readFile(target, 'utf8') !== output) throw new Error('Offline bundle is stale. Run npm run build:offline.');
  console.log(`Offline bundle verified: ${version}`);
} else {
  await writeFile(target, output);
  console.log(`Offline bundle prepared: ${version} (${assets.length} assets)`);
}
