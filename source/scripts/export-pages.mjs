// Copies the built site (dist/) into the repository root for GitHub Pages (branch main, / root).
// Usage: npm run build && npm run export        (target defaults to the parent folder)
import { cpSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
const target = resolve(process.argv[2] ?? '..');
const dist = resolve('dist');
if (!existsSync(dist)) { console.error('Run "npm run build" first.'); process.exit(1); }
rmSync(join(target, '_astro'), { recursive: true, force: true }); // drop stale hashed assets
for (const name of readdirSync(dist)) cpSync(join(dist, name), join(target, name), { recursive: true, force: true });
console.log(`Exported ${readdirSync(dist).length} entries to ${target}`);
