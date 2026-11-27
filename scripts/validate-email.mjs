import { readFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const html = await readFile('dist/email.html', 'utf8');
const skillValidator = '/Users/brandon/.codex/skills/design-to-responsive-email/scripts/validate-email.mjs';

await execFileAsync(process.execPath, [skillValidator, 'dist/email.html', '--type', 'transactional', '--strict'], {
  stdio: 'inherit'
});

console.log(`Validated ${Buffer.byteLength(html, 'utf8')} UTF-8 bytes.`);
