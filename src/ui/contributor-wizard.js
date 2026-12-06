import { ENRICHED_NODES } from '../data/index.js';

export const REPO_URL = 'https://github.com/aicuc/home-xray-lab';
export const FORK_EDIT_NODES_URL = 'https://github.com/aicuc/home-xray-lab/edit/main/src/data/nodes.js';

const CATEGORY_CODE_PREFIX = {
  drainage_odor: 'D',
  kitchen_flue_gas: 'K',
  chuanchuan_formaldehyde: 'F',
  seepage_structure: 'S',
  electrical_acoustic: 'E'
};

const CATEGORY_PARTICLE = {
  drainage_odor: 'odor',
  kitchen_flue_gas: 'smoke',
  chuanchuan_formaldehyde: 'formaldehyde',
  seepage_structure: 'water',
  electrical_acoustic: 'spark'
};

const ZONE_DEFAULT_COORDS = {
  bathroom: {
    hotspot: { x: -2.85, y: 0.65, z: -0.95 },
    camera: { position: [-1.45, 1.45, 0.75], target: [-2.85, 0.65, -0.95] }
  },
  kitchen: {
    hotspot: { x: 0.25, y: 1.15, z: -2.25 },
    camera: { position: [0.35, 1.85, -0.45], target: [0.25, 1.15, -2.25] }
  },
  living_bedroom: {
    hotspot: { x: 2.65, y: 1.05, z: 0.45 },
    camera: { position: [0.95, 1.65, 2.15], target: [2.65, 1.05, 0.45] }
  }
};

function slugifyId(rawTitle, prefix) {
  const ascii = String(rawTitle || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (ascii.length >= 4) return ascii.slice(0, 38);
  return `custom-${prefix.toLowerCase()}-${Date.now().toString(36).slice(-4)}`;
}

/**
 * Generates a ready-to-PR JSON node object, GitHub web-editor Fork link,
 * and pre-filled GitHub Issue link from user/inspector form fields.
 */
export function buildContributedNodeDraft(form = {}) {
  const zone = ['bathroom', 'kitchen', 'living_bedroom'].includes(form.zone)
    ? form.zone
    : 'bathroom';
  const category = CATEGORY_CODE_PREFIX[form.category] ? form.category : 'drainage_odor';
  const severity = ['致命一票否决', '高危隐患', '中度烦心', '低成本可修'].includes(form.severity)
    ? form.severity
    : '高危隐患';

  const prefix = CATEGORY_CODE_PREFIX[category];
  const existingCount = ENRICHED_NODES.filter((n) => n.code.startsWith(`${prefix}-`)).length;
  const nextCode = `${prefix}-${String(existingCount + 1).padStart(2, '0')}`;

  const title = (form.title || '卫生间排气扇止逆阀缺失串味').trim();
  const titleEn = (form.titleEn || 'Bathroom Exhaust Fan Missing Backdraft Damper').trim();
  const id = slugifyId(form.id || titleEn || title, prefix);

  const symptoms = String(form.symptoms || '反味, 厕所烟味, 排气扇倒灌')
    .split(/[,，、\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const inspect30s = (
    form.inspect30s ||
    '打开卫生间排气扇开关，将一张薄餐巾纸贴在风口测试吸力；关机后观察风口是否有邻居抽烟味倒灌。'
  ).trim();
  const mechanism = (
    form.mechanism ||
    '排风竖井公用正压时，若排气扇出风口止回叶片脱落或未密封，邻居家二手烟与潮湿浊气将顺风管倒灌。'
  ).trim();
  const standardSpec = (
    form.standardSpec ||
    '排风管接入公共风道处须加装硅胶密封止回阀并用铝箔胶带严密锁紧。'
  ).trim();
  const fixGuide = (
    form.fixGuide || '推开铝扣板吊顶，在排风扇软管与墙洞接口加装 ¥25 塑料/金属电动或重力止回阀。'
  ).trim();
  const estimatedCost = (form.estimatedCost || '¥20–50（自购风管止回阀加装）').trim();

  const coords = ZONE_DEFAULT_COORDS[zone];
  const recommendedView =
    category === 'chuanchuan_formaldehyde' || category === 'electrical_acoustic'
      ? 'hazard'
      : 'plumbing';

  const nodeObject = {
    id,
    code: nextCode,
    zone,
    category,
    title,
    titleEn,
    severity,
    symptoms: symptoms.length >= 2 ? symptoms : [...symptoms, '隐蔽工程隐患'],
    particleType: CATEGORY_PARTICLE[category],
    recommendedView,
    mechanism,
    standardSpec,
    inspect30s,
    fixGuide,
    estimatedCost,
    hotspot: { ...coords.hotspot },
    flowOrigin: { ...coords.hotspot },
    flowDirection: { x: 0.15, y: 0.88, z: 0.25 },
    barrierPoint: { ...coords.hotspot },
    camera: {
      position: [...coords.camera.position],
      target: [...coords.camera.target]
    }
  };

  const jsonSnippet = JSON.stringify(nodeObject, null, 2);

  const issueTitle = `[New Hazard Node] ${nextCode}: ${title} (${titleEn})`;
  const issueBody = [
    '### Community Residential Hazard Node Submission',
    '',
    `- **Zone**: \`${zone}\``,
    `- **Category**: \`${category}\``,
    `- **Severity**: \`${severity}\``,
    `- **30-Second Non-Destructive Check**: ${inspect30s}`,
    '',
    '#### Generated Node JSON (for `src/data/nodes.js`)',
    '```json',
    jsonSnippet,
    '```'
  ].join('\n');

  const issueUrl =
    `${REPO_URL}/issues/new?labels=${encodeURIComponent('hazard-node,community')}` +
    `&title=${encodeURIComponent(issueTitle)}` +
    `&body=${encodeURIComponent(issueBody)}`;

  return {
    nodeObject,
    jsonSnippet,
    forkEditUrl: FORK_EDIT_NODES_URL,
    issueUrl
  };
}
