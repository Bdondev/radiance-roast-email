import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const distFile = join(root, 'dist/email.html');
const previewFile = join(root, 'dist/preview.html');

await execFileAsync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit' });

const html = await readFile(distFile, 'utf8');
await writeFile(
  previewFile,
  html.replaceAll('{{ASSET_BASE_URL}}', '../assets').replaceAll('{{TRACK_ORDER_URL}}', '#')
);

console.log(`Preview generated: ${previewFile}`);
