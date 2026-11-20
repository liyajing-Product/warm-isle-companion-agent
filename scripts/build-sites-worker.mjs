import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

const build = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build', '--webpack'], { stdio: 'inherit' });
if (build.status !== 0) process.exit(build.status ?? 1);

await rm('dist', { recursive: true, force: true });
await mkdir('dist/server/src/lib', { recursive: true });
await mkdir('dist/server/worker', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await Promise.all([
  cp('out', 'dist/client', { recursive: true }),
  cp('.openai/hosting.json', 'dist/.openai/hosting.json'),
  cp('worker/index.mjs', 'dist/server/worker/index.mjs'),
  cp('worker/vent-persona.mjs', 'dist/server/worker/vent-persona.mjs'),
  cp('src/lib/vent-safety.mjs', 'dist/server/src/lib/vent-safety.mjs'),
]);
await writeFile('dist/server/index.js', "export { default } from './worker/index.mjs';\n");
