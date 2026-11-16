import { readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const jsFiles = (await readdir('js')).filter(file => file.endsWith('.js')).map(file => join('js', file));
jsFiles.push('sw.js');
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log(`Syntax OK: ${jsFiles.length} JavaScript files`);
