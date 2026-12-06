/**
 * Curated 6-Stop Guided Full-Apartment X-Ray Tour +
 * 2x Retina Architectural Blueprint Inspection Scorecard PNG Renderer.
 */

export const GUIDED_TOUR_STOPS = [
  {
    nodeId: 'basin-straight-pipe',
    viewMode: 'plumbing',
    compareMode: 'defect',
    durationMs: 4400,
    captionZh: '巡检 1/6 · 卫生间台盆直插波纹管无50mm存水弯（阴雨天反臭头号源头）',
    captionEn: 'Tour 1/6 · Vanity straight accordion drain missing 50mm water-seal U-trap'
  },
  {
    nodeId: 'upstairs-pipe-siphon',
    viewMode: 'plumbing',
    compareMode: 'defect',
    durationMs: 4400,
    captionZh: '巡检 2/6 · 楼上私改排污管引发立管负压虹吸抽干水封',
    captionEn: 'Tour 2/6 · Upstairs illegal pipe branch sucking floor-drain water traps dry'
  },
  {
    nodeId: 'bath-waterproof-low',
    viewMode: 'plumbing',
    compareMode: 'defect',
    durationMs: 4400,
    captionZh: '巡检 3/6 · 淋浴墙防水未刷满1.8m导致隔壁卧室背水面起皮发霉',
    captionEn: 'Tour 3/6 · Shower wall waterproofing <1.8m causing adjacent bedroom mold'
  },
  {
    nodeId: 'flue-valve-missing',
    viewMode: 'plumbing',
    compareMode: 'defect',
    durationMs: 4400,
    captionZh: '巡检 4/6 · 厨房吊顶内公共烟道止逆阀缺失导致做饭高峰油烟倒灌',
    captionEn: 'Tour 4/6 · Missing metal flue check valve leaking neighbor cooking smoke'
  },
  {
    nodeId: 'wardrobe-raw-mdf',
    viewMode: 'hazard',
    compareMode: 'defect',
    durationMs: 4600,
    captionZh: '巡检 5/6 · 串串房热力扫描：通顶贴皮裸露高脲醛胶密度板衣柜（一票否决）',
    captionEn: 'Tour 5/6 · Hazard Scan: Flip-rental raw urea-formaldehyde MDF wardrobe (Veto)'
  },
  {
    nodeId: 'shear-wall-rebar-cut',
    viewMode: 'plumbing',
    compareMode: 'defect',
    durationMs: 4400,
    captionZh: '巡检 6/6 · 建筑结构红线：违规开槽/拆改承重剪力墙切断受力钢筋',
    captionEn: 'Tour 6/6 · Structural Red Line: Severed steel rebar in load-bearing shear wall'
  }
];

function wrapCanvasLines(ctx, text, maxWidth) {
  const str = String(text || '');
  const isSpaced = str.includes(' ') && /[a-zA-Z]/.test(str);
  const units = isSpaced ? str.split(' ') : Array.from(str);
  const lines = [];
  let current = '';

  for (const u of units) {
    const candidate = current ? (isSpaced ? `${current} ${u}` : `${current}${u}`) : u;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = u;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Renders a 2x Retina Architectural Blueprint Inspection Scorecard PNG DataURL
 * suitable for sharing on Xiaohongshu, WeChat, Reddit, or Hacker News.
 */
export function renderScorecardPosterDataUrl(report, opts = {}) {
  if (typeof document === 'undefined') return null;

  const isEn = (opts.lang || report.lang) === 'en';
  const scale = 2; // 2x Retina crisp output (1440 x 1920 px)
  const W = 720;
  const H = 960;

  const canvas = document.createElement('canvas');
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  // 1. Warm Architectural Drafting Vellum Background + Blueprint Grid
  ctx.fillStyle = '#f5f0e6';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(24, 49, 83, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // 2. Double-Line Architectural Blueprint Frame
  ctx.strokeStyle = '#183153';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(20, 20, W - 40, H - 40);
  ctx.lineWidth = 1;
  ctx.strokeRect(26, 26, W - 52, H - 52);

  // 3. Top Header Banner
  ctx.fillStyle = '#183153';
  ctx.fillRect(26, 26, W - 52, 84);

  ctx.fillStyle = '#f5f0e6';
  ctx.font = 'bold 22px "Songti SC", Georgia, serif';
  ctx.fillText(
    isEn
      ? 'TouBi (透壁) · 3D Home X-Ray Inspection Scorecard'
      : '透壁 TouBi · 15分钟看房隐蔽工程体检单',
    46,
    64
  );

  ctx.fillStyle = '#99c9f7';
  ctx.font = '12px Menlo, Consolas, monospace';
  ctx.fillText(
    `DWG NO. TB-38X  |  DATE: ${report.inspectDate}  |  UNIT: ${report.houseName.slice(0, 34)}`,
    46,
    90
  );

  // 4. Score Hero Box + Rotated Grade Stamp
  ctx.fillStyle = '#fbf8f1';
  ctx.fillRect(42, 128, W - 84, 152);
  ctx.strokeStyle = 'rgba(24, 49, 83, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(42, 128, W - 84, 152);

  ctx.fillStyle = '#526985';
  ctx.font = 'bold 12px Menlo, monospace';
  ctx.fillText(isEn ? 'HOUSE HEALTH SCORE' : '房屋隐蔽工程健康分', 62, 156);

  ctx.fillStyle = report.verdictColor || '#0ca678';
  ctx.font = 'bold 68px Menlo, Consolas, monospace';
  ctx.fillText(String(report.score), 60, 224);

  ctx.fillStyle = '#667892';
  ctx.font = 'bold 20px Menlo, monospace';
  ctx.fillText('/ 100', 190, 222);

  // Verdict Title & Risk Distribution Pills
  ctx.fillStyle = '#183153';
  ctx.font = 'bold 19px "Songti SC", Georgia, serif';
  ctx.fillText(report.verdictTitle, 272, 166);

  const distText = isEn
    ? `Veto: ${report.counts.veto}  |  High: ${report.counts.high}  |  Mod: ${report.counts.medium}  |  DIY: ${report.counts.low}  (Passed: ${report.counts.pass})`
    : `致命否决 ${report.counts.veto}  |  高危 ${report.counts.high}  |  中度 ${report.counts.medium}  |  自修 ${report.counts.low}  (已验合格 ${report.counts.pass})`;
  ctx.fillStyle = '#3b516e';
  ctx.font = '12.5px "PingFang SC", sans-serif';
  ctx.fillText(distText, 272, 194);

  const adviceLines = wrapCanvasLines(ctx, report.verdictAdvice, 385).slice(0, 3);
  ctx.fillStyle = '#526985';
  ctx.font = '12.5px "PingFang SC", sans-serif';
  adviceLines.forEach((ln, idx) => {
    ctx.fillText(ln, 272, 218 + idx * 18);
  });

  // Rotated Architect Grade Stamp
  ctx.save();
  ctx.translate(W - 96, 162);
  ctx.rotate(-0.11);
  ctx.strokeStyle = report.verdictColor || '#0ca678';
  ctx.lineWidth = 3;
  ctx.strokeRect(-44, -22, 88, 44);
  ctx.fillStyle = report.verdictColor || '#0ca678';
  ctx.font = 'bold 20px Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`GRADE ${report.grade}`, 0, 7);
  ctx.restore();
  ctx.textAlign = 'left';

  // 5. Bargaining Strategy Banner
  ctx.fillStyle = '#efe8d8';
  ctx.fillRect(42, 294, W - 84, 68);
  ctx.fillStyle = '#d9480f';
  ctx.fillRect(42, 294, 5, 68);

  ctx.fillStyle = '#183153';
  ctx.font = 'bold 13px "PingFang SC", sans-serif';
  ctx.fillText(isEn ? 'BARGAINING & SIGNING STRATEGY' : '签约与压价谈判建议', 58, 316);

  ctx.fillStyle = '#3b516e';
  ctx.font = '12.5px "PingFang SC", sans-serif';
  wrapCanvasLines(ctx, report.negotiationTip, W - 116)
    .slice(0, 2)
    .forEach((ln, i) => ctx.fillText(ln, 58, 336 + i * 18));

  // 6. Top Flagged Hazards List
  ctx.fillStyle = '#183153';
  ctx.font = 'bold 15px "Songti SC", Georgia, serif';
  ctx.fillText(
    isEn
      ? `Flagged Concealed Hazards (${report.defectNodes.length})`
      : `现场检出隐患与整改预算 (${report.defectNodes.length} 项)`,
    42,
    392
  );

  ctx.strokeStyle = 'rgba(24, 49, 83, 0.25)';
  ctx.beginPath();
  ctx.moveTo(42, 402);
  ctx.lineTo(W - 42, 402);
  ctx.stroke();

  let curY = 424;
  const maxDefects = report.defectNodes.slice(0, 6);

  if (maxDefects.length === 0) {
    ctx.fillStyle = '#0ca678';
    ctx.font = 'bold 14px "PingFang SC", sans-serif';
    ctx.fillText(
      isEn
        ? '✓ Zero defects flagged so far — unit passes screening!'
        : '✓ 当前未标记异常隐患项（或可在右侧清单勾选现场实测结果后导出）',
      48,
      curY + 14
    );
    curY += 56;
  } else {
    for (const node of maxDefects) {
      ctx.fillStyle = '#fbf8f1';
      ctx.fillRect(42, curY - 14, W - 84, 66);
      ctx.strokeStyle = 'rgba(24, 49, 83, 0.16)';
      ctx.strokeRect(42, curY - 14, W - 84, 66);

      const sevCol =
        node.severity === '致命一票否决'
          ? '#b02518'
          : node.severity === '高危隐患'
            ? '#d9480f'
            : node.severity === '中度烦心'
              ? '#b36b00'
              : '#0ca678';
      ctx.fillStyle = sevCol;
      ctx.fillRect(42, curY - 14, 5, 66);

      const titleStr = isEn
        ? `[${node.code}] ${node.titleEn} · (${node.severityEn})`
        : `[${node.code}] ${node.title} · 【${node.severity}】`;
      ctx.fillStyle = '#183153';
      ctx.font = 'bold 13.5px "PingFang SC", sans-serif';
      ctx.fillText(titleStr.slice(0, 56), 56, curY + 7);

      const fixStr = isEn
        ? `Fix: ${node.estimatedCostEn} — ${node.fixGuideEn}`
        : `处方与预算：${node.estimatedCost} — ${node.fixGuide}`;
      ctx.fillStyle = '#526985';
      ctx.font = '12px "PingFang SC", sans-serif';
      wrapCanvasLines(ctx, fixStr, W - 112)
        .slice(0, 2)
        .forEach((ln, idx) => ctx.fillText(ln, 56, curY + 26 + idx * 16));

      curY += 74;
    }
    if (report.defectNodes.length > 6) {
      ctx.fillStyle = '#667892';
      ctx.font = 'italic 12px "PingFang SC", sans-serif';
      ctx.fillText(
        isEn
          ? `+ ${report.defectNodes.length - 6} more flagged node(s) in full text report…`
          : `+ 另有 ${report.defectNodes.length - 6} 项隐患详见导出的完整文本报告…`,
        48,
        curY
      );
    }
  }

  // 7. Bottom Open-Source Footer Banner
  ctx.fillStyle = '#183153';
  ctx.fillRect(26, H - 76, W - 52, 50);

  ctx.fillStyle = '#f5f0e6';
  ctx.font = 'bold 13px Menlo, Consolas, monospace';
  ctx.fillText('https://aicuc.github.io/home-xray-lab/', 44, H - 53);

  ctx.fillStyle = '#99c9f7';
  ctx.font = '11.5px "PingFang SC", sans-serif';
  ctx.fillText(
    isEn
      ? 'Open-Source Zero-Dependency 3D Home X-Ray Lab · github.com/aicuc/home-xray-lab'
      : '开源零依赖 3D 房屋隐蔽工程透视沙盘 · GitHub: aicuc/home-xray-lab（仅供参考）',
    44,
    H - 35
  );

  return canvas.toDataURL('image/png');
}
