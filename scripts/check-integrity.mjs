import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ZONES,
  CATEGORIES,
  SEVERITY_LEVELS,
  ENRICHED_NODES,
  DETECTOR_QUIZZES,
  getNodeById,
  buildFullDatasetPayload
} from '../src/data/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const REQUIRED_FILES = [
  '.nojekyll',
  '.gitignore',
  '.editorconfig',
  'LICENSE',
  'README.md',
  'package.json',
  'index.html',
  'data/home-xray-lab.json',
  'licenses/THREE-LICENSE.txt',
  'src/vendor/three.module.js',
  'src/vendor/OrbitControls.js',
  'src/data/zones.js',
  'src/data/nodes.js',
  'src/data/quizzes.js',
  'src/data/index.js',
  'src/scene/apartment-model.js',
  'src/scene/flow-particles.js',
  'src/scene/xray-scene.js',
  'src/ui/checklist-store.js',
  'src/ui/quiz-engine.js',
  'src/lib/home-xray-viewer.js',
  'src/lib/index.js',
  'src/lib/index.d.ts',
  'src/app.js',
  'src/styles.css',
  'examples/embed-demo.html',
  '.github/workflows/ci.yml'
];

async function main() {
  const errors = [];

  // 1. Check required files exist
  for (const rel of REQUIRED_FILES) {
    try {
      await fs.access(path.join(ROOT, rel));
    } catch {
      errors.push(`Missing required file: ${rel}`);
    }
  }

  // 2. Check node count & schema
  if (ENRICHED_NODES.length < 36) {
    errors.push(`Expected at least 36 nodes, found ${ENRICHED_NODES.length}`);
  }

  const validZones = new Set(ZONES.map((z) => z.id));
  const validCats = new Set(CATEGORIES.map((c) => c.id));
  const validSevs = new Set(Object.keys(SEVERITY_LEVELS));
  const seenIds = new Set();
  const seenCodes = new Set();

  for (const n of ENRICHED_NODES) {
    if (seenIds.has(n.id)) errors.push(`Duplicate node id: ${n.id}`);
    seenIds.add(n.id);

    if (seenCodes.has(n.code)) errors.push(`Duplicate node code: ${n.code}`);
    seenCodes.add(n.code);

    if (!validZones.has(n.zone)) errors.push(`Invalid zone on ${n.id}: ${n.zone}`);
    if (!validCats.has(n.category)) errors.push(`Invalid category on ${n.id}: ${n.category}`);
    if (!validSevs.has(n.severity)) errors.push(`Invalid severity on ${n.id}: ${n.severity}`);

    if (!Array.isArray(n.symptoms) || n.symptoms.length < 2) {
      errors.push(`Node ${n.id} must have >= 2 symptom keywords`);
    }
    for (const field of ['title', 'mechanism', 'standardSpec', 'inspect30s', 'fixGuide', 'estimatedCost']) {
      if (!n[field] || String(n[field]).trim().length < 6) {
        errors.push(`Node ${n.id} missing or too short field: ${field}`);
      }
    }

    const { x, y, z } = n.hotspot || {};
    if (![x, y, z].every(Number.isFinite)) {
      errors.push(`Node ${n.id} has non-finite hotspot coordinates`);
    } else if (Math.abs(x) > 4.5 || y < -0.6 || y > 3.3 || Math.abs(z) > 3.0) {
      errors.push(`Node ${n.id} hotspot (${x}, ${y}, ${z}) out of apartment cutaway bounds`);
    }

    if (!n.camera || !Array.isArray(n.camera.position) || n.camera.position.length !== 3) {
      errors.push(`Node ${n.id} missing valid 3D camera position`);
    }
  }

  // Check pairwise 3D hotspot non-overlap
  for (let i = 0; i < ENRICHED_NODES.length; i++) {
    for (let j = i + 1; j < ENRICHED_NODES.length; j++) {
      const a = ENRICHED_NODES[i];
      const b = ENRICHED_NODES[j];
      const dist = Math.hypot(
        a.hotspot.x - b.hotspot.x,
        a.hotspot.y - b.hotspot.y,
        a.hotspot.z - b.hotspot.z
      );
      if (dist < 0.05) {
        errors.push(`Hotspot collision (${dist.toFixed(3)}m) between ${a.id} and ${b.id}`);
      }
    }
  }

  // 3. Check quizzes reference valid node IDs
  for (const q of DETECTOR_QUIZZES) {
    if (!getNodeById(q.primaryTargetId)) {
      errors.push(`Quiz ${q.id} references unknown primaryTargetId: ${q.primaryTargetId}`);
    }
    for (const aid of q.acceptableIds) {
      if (!getNodeById(aid)) {
        errors.push(`Quiz ${q.id} references unknown acceptableId: ${aid}`);
      }
    }
  }

  // 4. Verify data/home-xray-lab.json matches live SDK output
  const jsonDisk = await fs.readFile(path.join(ROOT, 'data/home-xray-lab.json'), 'utf8');
  const expectedJson = JSON.stringify(buildFullDatasetPayload(), null, 2) + '\n';
  if (jsonDisk !== expectedJson) {
    errors.push('data/home-xray-lab.json is out of sync with src/data. Run `npm run build:data`.');
  }

  // 5. Verify index.html zero external CDN scripts/stylesheets & required anchors
  const indexHtml = await fs.readFile(path.join(ROOT, 'index.html'), 'utf8');
  if (/src=["']https?:\/\//i.test(indexHtml) || /href=["']https?:\/\//i.test(indexHtml)) {
    errors.push('index.html must remain 100% zero external runtime dependency (found http/https asset URL).');
  }
  for (const reqToken of ['importmap', 'checklistDrawer', 'quizToggleBtn', './src/vendor/three.module.js']) {
    if (!indexHtml.includes(reqToken)) {
      errors.push(`index.html missing required token: ${reqToken}`);
    }
  }

  if (errors.length > 0) {
    console.error('\n[check-integrity] FAILED with errors:');
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(
    `[check-integrity] OK — Verified ${REQUIRED_FILES.length} files, ${ENRICHED_NODES.length} non-overlapping 3D nodes across ${CATEGORIES.length} categories, ${DETECTOR_QUIZZES.length} detective cases, and zero external CDN dependencies.`
  );
}

main().catch((err) => {
  console.error('[check-integrity] Unexpected error:', err);
  process.exit(1);
});
