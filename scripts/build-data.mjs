import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFullDatasetPayload } from '../src/data/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '../data/home-xray-lab.json');

async function main() {
  const payload = buildFullDatasetPayload();
  const jsonText = JSON.stringify(payload, null, 2) + '\n';
  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, jsonText, 'utf8');
  console.log(
    `[build:data] Generated ${path.relative(process.cwd(), OUT_FILE)} (${payload.stats.totalNodes} nodes, ${payload.stats.quizzes} quizzes)`
  );
}

main().catch((err) => {
  console.error('[build:data] Failed:', err);
  process.exit(1);
});
