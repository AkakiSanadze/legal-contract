import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function collectJsFiles(dir) {
  if (!existsSync(dir)) return [];
  const entries = await readdir(dir, { withFileTypes: true });
  return entries
    .filter(e => e.isFile() && (e.name.endsWith('.js') || e.name.endsWith('.mjs')))
    .map(e => join(dir, e.name));
}

const filesToCheck = [
  ...(await collectJsFiles(join(rootDir, 'js'))),
  join(rootDir, 'sw.js'),
  ...(await collectJsFiles(join(rootDir, 'tests'))),
  ...(await collectJsFiles(join(rootDir, 'tests', 'helpers'))),
  ...(await collectJsFiles(join(rootDir, 'scripts')))
];

for (const file of filesToCheck) {
  const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const jsonFiles = ['package.json', 'manifest.json', 'schema.json'];
for (const rel of jsonFiles) {
  const fullPath = join(rootDir, rel);
  try {
    JSON.parse(await readFile(fullPath, 'utf8'));
  } catch (err) {
    console.error(`Invalid JSON in ${rel}:`, err.message);
    process.exit(1);
  }
}

console.log(`Syntax OK: ${filesToCheck.length} JS/MJS files and ${jsonFiles.length} JSON files`);
