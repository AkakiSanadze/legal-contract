import { readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const jsDir = join(rootDir, 'js');
const jsFiles = (await readdir(jsDir)).filter(file => file.endsWith('.js')).map(file => join(jsDir, file));
jsFiles.push(join(rootDir, 'sw.js'));
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log(`Syntax OK: ${jsFiles.length} JavaScript files`);
