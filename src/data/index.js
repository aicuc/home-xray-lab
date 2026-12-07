import { ZONES, CATEGORIES, SEVERITY_LEVELS, VIEW_MODES } from './zones.js';
import { INSPECTION_NODES } from './nodes.js';
import { DETECTOR_QUIZZES } from './quizzes.js';
import { UI_STRINGS, SEVERITY_EN, NODE_EN_DETAILS, QUIZ_EN_DETAILS } from './i18n.js';
import { NODE_COMPACT_CARDS, computeFormaldehydeConcentration } from './action-pills.js';

export {
  ZONES,
  CATEGORIES,
  SEVERITY_LEVELS,
  VIEW_MODES,
  INSPECTION_NODES,
  UI_STRINGS,
  SEVERITY_EN,
  NODE_EN_DETAILS,
  QUIZ_EN_DETAILS,
  NODE_COMPACT_CARDS,
  computeFormaldehydeConcentration
};

const ZONE_MAP = new Map(ZONES.map((z) => [z.id, z]));
const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

/**
 * Enriched canonical node list with bilingual Chinese + English metadata.
 */
export const ENRICHED_NODES = Object.freeze(
  INSPECTION_NODES.map((node) => {
    const zoneMeta = ZONE_MAP.get(node.zone);
    const catMeta = CATEGORY_MAP.get(node.category);
    const sevMeta = SEVERITY_LEVELS[node.severity];
    const enInfo = NODE_EN_DETAILS[node.id] || {};
    const compact = NODE_COMPACT_CARDS[node.id] || {};
    return Object.freeze({
      ...node,
      shortTitle: compact.shortZh || node.title,
      shortTitleEn: compact.shortEn || node.titleEn,
      microTag: compact.tagZh || node.severity,
      microTagEn: compact.tagEn || (SEVERITY_EN[node.severity] || 'Check'),
      toolType: compact.tool || 'flashlight',
      actionPills: Object.freeze(compact.pillsZh || []),
      actionPillsEn: Object.freeze(compact.pillsEn || []),
      zoneLabel: zoneMeta ? zoneMeta.label : node.zone,
      zoneLabelEn: zoneMeta ? zoneMeta.labelEn : node.zone,
      categoryLabel: catMeta ? catMeta.label : node.category,
      categoryLabelEn: catMeta ? catMeta.labelEn : node.category,
      severityEn: SEVERITY_EN[node.severity] || (sevMeta ? sevMeta.labelEn : 'Moderate'),
      severityPenalty: sevMeta ? sevMeta.penalty : 10,
      severityId: sevMeta ? sevMeta.id : 'medium',
      symptomsEn: enInfo.symptomsEn || [],
      inspect30sEn: enInfo.inspect30sEn || node.inspect30s,
      mechanismEn: enInfo.mechanismEn || node.mechanism,
      standardSpecEn: enInfo.standardSpecEn || node.standardSpec,
      fixGuideEn: enInfo.fixGuideEn || node.fixGuide,
      estimatedCostEn: enInfo.estimatedCostEn || node.estimatedCost
    });
  })
);

/**
 * Enriched bilingual blind-test detective cases.
 */
export const ENRICHED_QUIZZES = Object.freeze(
  DETECTOR_QUIZZES.map((q) => {
    const qEn = QUIZ_EN_DETAILS[q.id] || {};
    return Object.freeze({
      ...q,
      titleEn: qEn.titleEn || q.title,
      promptEn: qEn.promptEn || q.prompt,
      clueTagsEn: qEn.clueTagsEn || q.clueTags,
      explanationEn: qEn.explanationEn || q.explanation
    });
  })
);

export { ENRICHED_QUIZZES as DETECTOR_QUIZZES };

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
 * Bilingual reverse symptom & keyword search across all 38 residential inspection nodes.
 * Supports both Chinese ("反味", "油烟", "甲醛") and English ("odor", "smoke", "formaldehyde").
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
    if (severity !== 'all' && node.severity !== severity && node.severityEn !== severity) {
      return false;
    }
    if (tokens.length === 0) return true;

    const haystack = [
      node.id,
      node.code,
      node.title,
      node.titleEn,
      node.zoneLabel,
      node.zoneLabelEn,
      node.categoryLabel,
      node.categoryLabelEn,
      node.severity,
      node.severityEn,
      node.hotTopic || '',
      ...(node.symptoms || []),
      ...(node.symptomsEn || []),
      node.mechanism,
      node.mechanismEn,
      node.inspect30s,
      node.inspect30sEn,
      node.fixGuide,
      node.fixGuideEn
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((tok) => haystack.includes(tok));
  });

  if (tokens.length === 0) return filtered;

  return [...filtered].sort((a, b) => {
    const scoreNode = (n) => {
      let s = 0;
      const titleLower = `${n.title} ${n.titleEn}`.toLowerCase();
      const symLower = [...(n.symptoms || []), ...(n.symptomsEn || [])].join(' ').toLowerCase();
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
 * and plain-text exportable inspection report in either Chinese ('zh') or English ('en').
 */
export function computeHouseHealthReport(statusMap = {}, meta = {}) {
  const isEn = meta.lang === 'en';
  const defaultLabel = isEn ? 'Unlabeled Viewing Unit' : '待看房源（现场实测）';
  const houseLabel = (meta.houseName || defaultLabel).trim() || defaultLabel;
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
    score = 45;
  }

  let grade = 'A';
  let verdictTitle = isEn
    ? 'Healthy Choice · Solid Hidden Engineering'
    : '安心优选 · 隐蔽工程健康';
  let verdictColor = '#0ca678';
  let verdictAdvice = isEn
    ? 'Zero structural, formaldehyde, or major seepage red flags spotted. Any minor trap or gasket tweaks cost under $15 DIY.'
    : '未发现结构、甲醛与严重漏水硬伤。若有少量地漏/下水密封小瑕疵，花几十元配件即可自修安心入住。';
  let negotiationTip = isEn
    ? 'Strong fundamentals—negotiate standard lease perks such as 3–7 days rent-free move-in or appliance deep cleaning.'
    : '房屋底子扎实，可围绕租期稳定性、免租期（3–7天）或家电清洗争取常规优惠。';

  if (vetoCount > 0) {
    grade = 'F';
    verdictTitle = isEn
      ? 'Walk-Away Veto · Critical Safety / Toxin Red Line'
      : '高危劝退 · 触发一票否决红线';
    verdictColor = '#b02518';
    verdictAdvice = isEn
      ? `Triggered ${vetoCount} Walk-Away Veto hazard(s) (raw MDF formaldehyde, glued coir pad, cracked gas hose, shock risk, or cut shear-wall rebar). Do NOT pay an impulse deposit!`
      : `命中 ${vetoCount} 项「致命一票否决」隐患（如串串房密度板/胶水棕垫、燃气老化穿墙、热水器触电隐患或拆改承重结构）。切勿因装修好看或租金略低冲动交定金！`;
    negotiationTip = isEn
      ? 'Walk away immediately unless the issue is a standalone replaceable item (e.g. landlord replaces old heater/gas hose before signing).'
      : '除非是独立可替换项（如房东同意签约前换掉全新品牌热水器/燃气波纹管、搬走劣质床垫），否则建议直接放弃看下一套！';
  } else if (score < 60 || highCount >= 2) {
    grade = 'D';
    verdictTitle = isEn
      ? 'High Risk · Multiple Concealed Defects'
      : '谨慎避坑 · 硬装暗病较多';
    verdictColor = '#d9480f';
    verdictAdvice = isEn
      ? `Found ${highCount} high-risk and ${mediumCount} moderate defects likely to cause chronic seepage, odor backflow, or neighbor disputes.`
      : `发现 ${highCount} 项高危隐患与 ${mediumCount} 项中度问题，后期极易陷入漏水反臭或邻里物业漫长扯皮。`;
    negotiationTip = isEn
      ? 'Avoid leasing as-is; if location is irreplaceable, mandate pre-move-in written repairs and negotiate 8%–15% off rent.'
      : '不建议现况承租；若地段不可替代，必须将整改条款逐条写进补充协议，未验收合格前不计租，并压价 8%–15%。';
  } else if (score < 82 || highCount === 1 || mediumCount >= 2) {
    grade = 'C';
    verdictTitle = isEn
      ? 'Conditional Pass · Bargain & Repair Before Move-In'
      : '有条件签约 · 适合带图压价整改';
    verdictColor = '#b36b00';
    verdictAdvice = isEn
      ? 'Moderate issues (e.g. flue check valve, toilet wax flange, or minor sill leak) require handyman repair prior to occupancy.'
      : '存在局部烟道止逆阀、马桶法兰或渗潮等常见通病，需房东在入住前派师傅修复。';
    negotiationTip = isEn
      ? 'Share this inspection card to request landlord-paid repairs ($30–$90) or a monthly rent discount.'
      : '现场出示本排查清单照片，要求房东承担师傅上门维修费（约 ¥150–500）或每月减免租金 ¥100–250。';
  } else if (defectNodes.length > 0) {
    grade = 'B';
    verdictTitle = isEn
      ? 'Good Condition · Easy Low-Cost DIY Fixes'
      : '总体良好 · 低成本微调即住';
    verdictColor = '#0ca678';
    verdictAdvice = isEn
      ? `Only ${defectNodes.length} minor DIY-fixable item(s) found (e.g. sink U-trap bung, magnetic drain core, or curtain wash).`
      : `仅发现 ${defectNodes.length} 项轻微易修细节（多为存水弯密封塞、防臭地漏芯或遮光帘水洗），可低成本自理。`;
    negotiationTip = isEn
      ? 'Ask the landlord to reimburse ~$15 in anti-odor fittings and document existing wear on move-in video.'
      : '可顺带请房东报销几十元防臭配件材料费，并在房屋交接单拍视频留底免责。';
  }

  const lines = isEn
    ? [
        '============================================================',
        '  TouBi (透壁) · 15-Minute Home X-Ray Inspection Report',
        '============================================================',
        `Property Note : ${houseLabel}`,
        `Date          : ${inspectDate}`,
        `Health Score  : ${score} / 100 (Grade ${grade} · ${verdictTitle})`,
        `Checked Items : ${defectNodes.length + passedNodes.length} / ${ENRICHED_NODES.length} (${defectNodes.length} Defects · ${passedNodes.length} Passed)`,
        `Risk Breakdown: Veto ${vetoCount} | High ${highCount} | Moderate ${mediumCount} | DIY ${lowCount}`,
        '------------------------------------------------------------',
        `[Verdict] ${verdictAdvice}`,
        `[Bargaining Strategy] ${negotiationTip}`,
        '------------------------------------------------------------'
      ]
    : [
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
    lines.push(isEn ? '[Flagged Hazards & Remedies]' : '【发现隐患明细与处置方案】');
    defectNodes.forEach((n, idx) => {
      if (isEn) {
        lines.push(
          `${idx + 1}. [${n.severityEn}] (${n.code} · ${n.zoneLabelEn}) ${n.titleEn}`,
          `   - Mechanism: ${n.mechanismEn}`,
          `   - Remedy   : ${n.fixGuideEn}`,
          `   - Est. Cost: ${n.estimatedCostEn}`
        );
      } else {
        lines.push(
          `${idx + 1}. [${n.severity}] (${n.code} · ${n.zoneLabel}) ${n.title}`,
          `   - 现场现象/原理：${n.mechanism.slice(0, 68)}...`,
          `   - 整改方案：${n.fixGuide}`,
          `   - 预估成本：${n.estimatedCost}`
        );
      }
    });
  } else {
    lines.push(
      isEn ? '[Flagged Hazards] None flagged yet.' : '【发现隐患明细】暂未标记异常隐患项。'
    );
  }

  if (passedNodes.length > 0) {
    lines.push('------------------------------------------------------------');
    lines.push(
      isEn
        ? `[Verified Compliant (${passedNodes.length})]: ` +
            passedNodes.map((n) => `${n.code} ${n.titleEn}`).join('; ')
        : `【已核验合格项 (${passedNodes.length})】：` +
            passedNodes.map((n) => `${n.code} ${n.title}`).join('；')
    );
  }

  lines.push(
    '------------------------------------------------------------',
    isEn
      ? 'Generated via TouBi 3D Home X-Ray Lab (https://aicuc.github.io/home-xray-lab/) — For non-destructive screening only.'
      : '免责声明：本报告由「透壁 TouBi 3D 房屋隐蔽工程排查沙盘」(aicuc.github.io/home-xray-lab) 生成，仅供看房现场初筛参考。'
  );

  return {
    lang: isEn ? 'en' : 'zh',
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
    schemaVersion: '1.2.0',
    project: 'toubi-home-xray-lab',
    title: '透壁 (TouBi) · 3D 房屋隐蔽工程与反味/漏水/串串房透视排查数据集',
    subtitleEn: 'TouBi — Interactive 3D Home Plumbing, Odor Backflow & Rental Hazard X-Ray Dataset',
    stats: {
      totalNodes: ENRICHED_NODES.length,
      zones: ZONES.length,
      categories: CATEGORIES.length,
      quizzes: ENRICHED_QUIZZES.length
    },
    zones: ZONES,
    categories: CATEGORIES,
    severityLevels: SEVERITY_LEVELS,
    viewModes: VIEW_MODES,
    nodes: ENRICHED_NODES,
    quizzes: ENRICHED_QUIZZES
  };
}
