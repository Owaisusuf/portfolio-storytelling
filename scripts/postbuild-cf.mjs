import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(outDir)) {
  console.error('[postbuild-cf] Expected Next.js static export directory "out" was not found.');
  process.exit(1);
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.cpSync(outDir, distDir, { recursive: true });

console.log('[postbuild-cf] Copied static export from out/ to dist/ for Cloudflare Pages.');
