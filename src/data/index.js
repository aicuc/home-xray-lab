import { ZONES, CATEGORIES, SEVERITY_LEVELS, VIEW_MODES } from './zones.js';
import { INSPECTION_NODES } from './nodes.js';
import { DETECTOR_QUIZZES } from './quizzes.js';

export { ZONES, CATEGORIES, SEVERITY_LEVELS, VIEW_MODES, INSPECTION_NODES, DETECTOR_QUIZZES };

const ZONE_MAP = new Map(ZONES.map((z) => [z.id, z]));
const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

/**
 * Enriched canonical node list with zoneLabel, categoryLabel, and severityMeta.
 */
export const ENRICHED_NODES = Object.freeze(
  INSPECTION_NODES.map((node) => {
    const zoneMeta = ZONE_MAP.get(node.zone);
    const catMeta = CATEGORY_MAP.get(node.category);
    const sevMeta = SEVERITY_LEVELS[node.severity];
    return Object.freeze({
      ...node,
      zoneLabel: zoneMeta ? zoneMeta.label : node.zone,
      categoryLabel: catMeta ? catMeta.label : node.category,
      severityPenalty: sevMeta ? sevMeta.penalty : 10,
      severityId: sevMeta ? sevMeta.id : 'medium'
    });
  })
);

const NODE_BY_ID = new Map(ENRICHED_NODES.map((n) => [n.id, n]));
const NODE_BY_CODE = new Map(ENRICHED_NODES.map((n) => [n.code.toUpperCase(), n]));

export function getAllNodes() {
  return ENRICHED_NODES;
}

export function getNodeById(idOrCode) {
  if (!idOrCode) return null;
  const raw = String(idOrCode).trim();
  return NODE_BY_ID.get(raw) || NODE_BY_CODE.get(raw.toUpperCase()) || null;
}

export function getNodesByZone(zoneId) {
  if (!zoneId || zoneId === 'all') return ENRICHED_NODES;
  return ENRICHED_NODES.filter((n) => n.zone === zoneId);
}

export function getNodesByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return ENRICHED_NODES;
  return ENRICHED_NODES.filter((n) => n.category === categoryId);
}

/**
 * Reverse symptom & keyword search across all 38 residential inspection nodes.
 * @param {string} query - e.g. "反味", "油烟", "甲醛", "漏水", "洗衣机", "马桶", "插座"
 * @param {{ zone?: string, category?: string, severity?: string }} [filters]
 */
export function searchNodesBySymptom(query = '', filters = {}) {
  const { zone = 'all', category = 'all', severity = 'all' } = filters;
  const tokens = String(query || '')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = ENRICHED_NODES.filter((node) => {
    if (zone !== 'all' && node.zone !== zone) return false;
    if (category !== 'all' && node.category !== category) return false;
    if (severity !== 'all' && node.severity !== severity) return false;
    if (tokens.length === 0) return true;

    const haystack = [
      node.id,
      node.code,
      node.title,
      node.titleEn,
      node.zoneLabel,
      node.categoryLabel,
      node.severity,
      node.hotTopic || '',
      ...(node.symptoms || []),
      node.mechanism,
      node.inspect30s,
      node.fixGuide
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => haystack.includes(tok));
  });

  if (tokens.length === 0) return filtered;

  // Rank exact symptom/title hits higher than deep body hits
  return [...filtered].sort((a, b) => {
    const scoreNode = (n) => {
      let s = 0;
      const titleLower = n.title.toLowerCase();
      const symLower = (n.symptoms || []).join(' ').toLowerCase();
      for (const tok of tokens) {
        if (titleLower.includes(tok)) s += 6;
        if (symLower.includes(tok)) s += 5;
        if ((n.hotTopic || '').toLowerCase().includes(tok)) s += 3;
      }
      return s;
    };
    return scoreNode(b) - scoreNode(a);
  });
}

/**
 * Computes a live 15-minute viewing scorecard, walk-away / bargaining verdict,
 * and plain-text exportable inspection report.
 *
 * `statusMap`: Record<nodeId, 'defect' | 'pass' | 'unchecked'>
 * - 'defect': user spotted this hazard during viewing!
 * - 'pass': user verified this node is clean/compliant!
 */
export function computeHouseHealthReport(statusMap = {}, meta = {}) {
  const houseLabel = (meta.houseName || '待看房源（未命名）').trim();
  const inspectDate = meta.inspectDate || new Date().toISOString().slice(0, 10);

  const defectNodes = [];
  const passedNodes = [];

  for (const node of ENRICHED_NODES) {
    const st = statusMap[node.id];
    if (st === 'defect') defectNodes.push(node);
    else if (st === 'pass') passedNodes.push(node);
  }

  let rawPenalty = 0;
  let vetoCount = 0;
  let highCount = 0;
  let mediumCount = 0;
  let lowCount = 0;

  for (const d of defectNodes) {
    rawPenalty += d.severityPenalty;
    if (d.severity === '致命一票否决') vetoCount += 1;
    else if (d.severity === '高危隐患') highCount += 1;
    else if (d.severity === '中度烦心') mediumCount += 1;
    else lowCount += 1;
  }

  let score = Math.max(0, Math.min(100, 100 - rawPenalty));
  if (vetoCount > 0 && score > 45) {
    score = 45; // Any walk-away veto caps health score below passing
  }

  let grade = 'A';
  let verdictTitle = '安心优选 · 隐蔽工程健康';
  let verdictColor = '#0ca678';
  let verdictAdvice = '未发现结构、甲醛与严重漏水硬伤。若有少量地漏/下水密封小瑕疵，花几十元配件即可自修安心入住。';
  let negotiationTip = '房屋底子扎实，可围绕租期稳定性、免租期（3–7天）或家电清洗争取常规优惠。';

  if (vetoCount > 0) {
    grade = 'F';
    verdictTitle = '高危劝退 · 触发一票否决红线';
    verdictColor = '#b02518';
    verdictAdvice = `命中 ${vetoCount} 项「致命一票否决」隐患（如串串房密度板/胶水棕垫、燃气老化穿墙、热水器触电隐患或拆改承重结构）。切勿因装修好看或租金略低冲动交定金！`;
    negotiationTip = '除非是独立可替换项（如房东同意签约前换掉全新品牌热水器/燃气波纹管、搬走劣质床垫），否则建议直接放弃看下一套！';
  } else if (score < 60 || highCount >= 2) {
    grade = 'D';
    verdictTitle = '谨慎避坑 · 硬装暗病较多';
    verdictColor = '#d9480f';
    verdictAdvice = `发现 ${highCount} 项高危隐患与 ${mediumCount} 项中度问题，后期极易陷入漏水反臭或邻里物业漫长扯皮。`;
    negotiationTip = '不建议现况承租；若地段不可替代，必须将整改条款逐条写进补充协议，未验收合格前不计租，并压价 8%–15%。';
  } else if (score < 82 || highCount === 1 || mediumCount >= 2) {
    grade = 'C';
    verdictTitle = '有条件签约 · 适合带图压价整改';
    verdictColor = '#b36b00';
    verdictAdvice = '存在局部烟道止逆阀、马桶法兰或渗潮等常见通病，需房东在入住前派师傅修复。';
    negotiationTip = '现场出示本排查清单照片，要求房东承担师傅上门维修费（约 ¥150–500）或每月减免租金 ¥100–250。';
  } else if (defectNodes.length > 0) {
    grade = 'B';
    verdictTitle = '总体良好 · 低成本微调即住';
    verdictColor = '#0ca678';
    verdictAdvice = `仅发现 ${defectNodes.length} 项轻微易修细节（多为存水弯密封塞、防臭地漏芯或遮光帘水洗），可低成本自理。`;
    negotiationTip = '可顺带请房东报销几十元防臭配件材料费，并在房屋交接单拍视频留底免责。';
  }

  const lines = [
    '============================================================',
    '  透壁 (TouBi) · 15分钟看房隐蔽工程透视排查报告',
    '============================================================',
    `房源备注：${houseLabel}`,
    `排查日期：${inspectDate}`,
    `综合健康分：${score} / 100 （评级：${grade} · ${verdictTitle}）`,
    `已核验项：共检查 ${defectNodes.length + passedNodes.length} / ${ENRICHED_NODES.length} 项（发现隐患 ${defectNodes.length} 项 · 合格通过 ${passedNodes.length} 项）`,
    `风险分布：致命否决 ${vetoCount} | 高危隐患 ${highCount} | 中度烦心 ${mediumCount} | 低成本可修 ${lowCount}`,
    '------------------------------------------------------------',
    `【核心结论】${verdictAdvice}`,
    `【议价与签约策略】${negotiationTip}`,
    '------------------------------------------------------------'
  ];

  if (defectNodes.length > 0) {
    lines.push('【发现隐患明细与处置方案】');
    defectNodes.forEach((n, idx) => {
      lines.push(
        `${idx + 1}. [${n.severity}] (${n.code} · ${n.zoneLabel}) ${n.title}`,
        `   - 现场现象/原理：${n.mechanism.slice(0, 68)}...`,
        `   - 整改方案：${n.fixGuide}`,
        `   - 预估成本：${n.estimatedCost}`
      );
    });
  } else {
    lines.push('【发现隐患明细】暂未标记异常隐患项。');
  }

  if (passedNodes.length > 0) {
    lines.push('------------------------------------------------------------');
    lines.push(
      `【已核验合格项 (${passedNodes.length})】：` +
        passedNodes.map((n) => `${n.code} ${n.title}`).join('；')
    );
  }

  lines.push(
    '------------------------------------------------------------',
    '免责声明：本报告由「透壁 TouBi 3D 房屋隐蔽工程排查沙盘」生成，仅供租房/购房现场初筛参考，不替代具备CMA资质的室内空气检测或持证结构安全鉴定。'
  );

  return {
    houseName: houseLabel,
    inspectDate,
    score,
    grade,
    verdictTitle,
    verdictColor,
    verdictAdvice,
    negotiationTip,
    checkedCount: defectNodes.length + passedNodes.length,
    totalCount: ENRICHED_NODES.length,
    counts: {
      defect: defectNodes.length,
      pass: passedNodes.length,
      veto: vetoCount,
      high: highCount,
      medium: mediumCount,
      low: lowCount
    },
    defectNodes,
    passedNodes,
    plainTextReport: lines.join('\n')
  };
}

export function buildFullDatasetPayload() {
  return {
    schemaVersion: '1.0.0',
    project: 'toubi-home-xray-lab',
    title: '透壁 (TouBi) · 3D 房屋隐蔽工程与反味/漏水/串串房透视排查数据集',
    subtitleEn: 'TouBi — Interactive 3D Home Plumbing, Odor Backflow & Rental Hazard X-Ray Dataset',
    stats: {
      totalNodes: ENRICHED_NODES.length,
      zones: ZONES.length,
      categories: CATEGORIES.length,
      quizzes: DETECTOR_QUIZZES.length
    },
    zones: ZONES,
    categories: CATEGORIES,
    severityLevels: SEVERITY_LEVELS,
    viewModes: VIEW_MODES,
    nodes: ENRICHED_NODES,
    quizzes: DETECTOR_QUIZZES
  };
}
