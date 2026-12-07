import {
  CATEGORIES,
  ENRICHED_NODES,
  UI_STRINGS,
  SEVERITY_EN,
  computeFormaldehydeConcentration,
  getNodeById,
  searchNodesBySymptom
} from './data/index.js';
import { HomeXrayScene } from './scene/xray-scene.js';
import { ChecklistStore } from './ui/checklist-store.js';
import { DetectiveQuizEngine } from './ui/quiz-engine.js';
import { LabSoundFX } from './ui/sound-fx.js';
import { buildContributedNodeDraft } from './ui/contributor-wizard.js';
import {
  GUIDED_TOUR_STOPS,
  renderScorecardPosterDataUrl
} from './ui/poster-exporter.js';

const LANG_STORAGE_KEY = 'toubi_home_xray_lang_v1';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const qLang = (params.get('lang') || '').toLowerCase();
  if (qLang === 'en' || qLang === 'zh') return qLang;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'zh';
}

/**
 * Generates an interactive architectural cross-section SVG schematic for the active node
 * comparing Defect failure vs Code-Compliant physical barrier—zero prose required!
 */
function buildBlueprintSchematicSvg(node, isStd, isEn) {
  const cat = node.category;
  if (cat === 'drainage_odor') {
    return isStd
      ? `<svg viewBox="0 0 280 104" aria-label="50mm U-Trap Seal">
          <rect width="280" height="104" fill="#0d1b2a"/>
          <path d="M70 14 V62 C70 84, 114 84, 114 60 V42 C114 30, 146 30, 146 44 V94" fill="none" stroke="#99e9f2" stroke-width="14" stroke-linecap="round"/>
          <path d="M70 46 V62 C70 84, 114 84, 114 60 V46" fill="none" stroke="#0ca678" stroke-width="12"/>
          <line x1="50" y1="46" x2="128" y2="46" stroke="#20c997" stroke-dasharray="3 2"/>
          <text x="166" y="42" fill="#63e6be" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '✓ 50mm WATER SEAL' : '✓ ≥50mm 水封气密阻断'}</text>
          <text x="166" y="62" fill="#99e9f2" font-size="10" font-family="monospace">${isEn ? '0% H2S Gas Escape' : '硫化氢沼气 0 穿透'}</text>
        </svg>`
      : `<svg viewBox="0 0 280 104" aria-label="Straight Pipe Odor Leak">
          <rect width="280" height="104" fill="#0d1b2a"/>
          <path d="M96 16 V92" fill="none" stroke="#ffa94d" stroke-width="13" stroke-dasharray="6 3"/>
          <circle cx="96" cy="46" r="4" fill="#a9e34b"/><circle cx="88" cy="30" r="5" fill="#94d82d"/><circle cx="106" cy="24" r="4" fill="#c0eb75"/>
          <path d="M96 76 L96 20" stroke="#94d82d" stroke-width="2.5" stroke-dasharray="4 3"/>
          <text x="136" y="42" fill="#ffa94d" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '⚠ 0mm WATER SEAL' : '⚠ 无存水弯 + 环缝裸插'}</text>
          <text x="136" y="62" fill="#c0eb75" font-size="10" font-family="monospace">${isEn ? 'H2S & Drain Flies Surge' : '阴天低压沼气直涌室内'}</text>
        </svg>`;
  }

  if (cat === 'kitchen_flue_gas') {
    return isStd
      ? `<svg viewBox="0 0 280 104">
          <rect width="280" height="104" fill="#0d1b2a"/>
          <rect x="34" y="8" width="44" height="88" fill="#1b263b" stroke="#74c0fc"/>
          <rect x="78" y="34" width="76" height="24" fill="#183153" stroke="#63e6be"/>
          <line x1="82" y1="34" x2="82" y2="58" stroke="#20c997" stroke-width="5"/>
          <text x="48" y="54" fill="#ffa94d" font-size="12">↑↑</text>
          <text x="164" y="44" fill="#63e6be" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '✓ DAMPER SNAPPED SHUT' : '✓ 金属止逆阀闭合锁死'}</text>
          <text x="164" y="64" fill="#99e9f2" font-size="10" font-family="monospace">${isEn ? 'Flue Smoke Blocked' : '公用烟道油烟 100% 隔绝'}</text>
        </svg>`
      : `<svg viewBox="0 0 280 104">
          <rect width="280" height="104" fill="#0d1b2a"/>
          <rect x="34" y="8" width="44" height="88" fill="#2b1d12" stroke="#ff922b"/>
          <rect x="78" y="34" width="72" height="24" fill="#2b1d12" stroke="#ff6b6b" stroke-dasharray="4 2"/>
          <circle cx="104" cy="46" r="6" fill="#ff922b" opacity="0.8"/><circle cx="128" cy="44" r="8" fill="#ffa94d" opacity="0.65"/>
          <text x="158" y="44" fill="#ff922b" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '⚠ BACKFLOW LEAK' : '⚠ 缺止逆阀 / 吊顶漏烟'}</text>
          <text x="158" y="64" fill="#ffd8a8" font-size="10" font-family="monospace">${isEn ? '+380Pa Flue Backpressure' : '晚高峰高压油烟倒灌全屋'}</text>
        </svg>`;
  }

  if (cat === 'chuanchuan_formaldehyde') {
    return isStd
      ? `<svg viewBox="0 0 280 104">
          <rect width="280" height="104" fill="#0d1b2a"/>
          <rect x="28" y="24" width="84" height="56" rx="3" fill="#12382f" stroke="#20c997" stroke-width="2.5"/>
          <text x="44" y="56" fill="#63e6be" font-size="11" font-family="monospace" font-weight="bold">ENF ≤0.025</text>
          <text x="130" y="44" fill="#63e6be" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '✓ 6-SIDE PUR SEALED' : '✓ ENF无醛胶六面封边'}</text>
          <text x="130" y="64" fill="#99e9f2" font-size="10" font-family="monospace">${isEn ? 'Safe Even @ 35°C' : '高温关窗仍远低于0.08国标'}</text>
        </svg>`
      : `<svg viewBox="0 0 280 104">
          <rect width="280" height="104" fill="#0d1b2a"/>
          <rect x="28" y="24" width="76" height="56" fill="#4a2545" stroke="#da77f2" stroke-dasharray="4 2"/>
          <circle cx="116" cy="36" r="5" fill="#da77f2"/><circle cx="128" cy="54" r="7" fill="#be4bdb" opacity="0.75"/><circle cx="114" cy="68" r="4" fill="#f3d9fa"/>
          <text x="144" y="44" fill="#f3d9fa" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '☣ RAW UF-RESIN CORE' : '☣ 裸露脲醛胶密度板/棕垫'}</text>
          <text x="144" y="64" fill="#eebefa" font-size="10" font-family="monospace">${isEn ? '>23°C 3–15 Yr Off-Gas' : '>23°C 持续挥发 3–15 年'}</text>
        </svg>`;
  }

  if (cat === 'electrical_acoustic') {
    return isStd
      ? `<svg viewBox="0 0 280 104">
          <rect width="280" height="104" fill="#0d1b2a"/>
          <rect x="30" y="28" width="90" height="48" rx="6" fill="#183153" stroke="#63e6be"/>
          <circle cx="50" cy="52" r="7" fill="#1e293b" stroke="#475569"/>
          <circle cx="75" cy="52" r="7" fill="#20c997"/><circle cx="100" cy="52" r="7" fill="#20c997"/>
          <text x="136" y="44" fill="#63e6be" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '✓ PE GROUND + 30mA RCD' : '✓ 左零右火上接地合格'}</text>
          <text x="136" y="64" fill="#99e9f2" font-size="10" font-family="monospace">${isEn ? '0.1s Trip Protection' : '双绿灯亮 · 0.1s 漏保跳闸'}</text>
        </svg>`
      : `<svg viewBox="0 0 280 104">
          <rect width="280" height="104" fill="#0d1b2a"/>
          <rect x="30" y="28" width="90" height="48" rx="6" fill="#2b171c" stroke="#ff6b6b"/>
          <circle cx="50" cy="52" r="7" fill="#ff4d4f"/><circle cx="75" cy="52" r="7" fill="#f59f00"/><circle cx="100" cy="52" r="7" fill="#ff4d4f"/>
          <text x="136" y="44" fill="#ff8787" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '⚡ FAULT: NO PE / RCD' : '⚡ 假地线 / 漏保或隔音缺失'}</text>
          <text x="136" y="64" fill="#ffc9c9" font-size="10" font-family="monospace">${isEn ? 'Shock / Noise Hazard' : '红灯报警 · 触电或共振高危'}</text>
        </svg>`;
  }

  // seepage_structure
  return isStd
    ? `<svg viewBox="0 0 280 104">
        <rect width="280" height="104" fill="#0d1b2a"/>
        <rect x="64" y="14" width="16" height="76" fill="#334155"/>
        <line x1="61" y1="16" x2="61" y2="88" stroke="#20c997" stroke-width="5"/>
        <text x="104" y="44" fill="#63e6be" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '✓ 1.8m SEAL & INTACT REBAR' : '✓ 1.8m满刷防水 + 主筋完整'}</text>
        <text x="104" y="64" fill="#99e9f2" font-size="10" font-family="monospace">${isEn ? 'Dry Wall & Seismic Safe' : '背水面干燥 · 抗震结构合规'}</text>
      </svg>`
    : `<svg viewBox="0 0 280 104">
        <rect width="280" height="104" fill="#0d1b2a"/>
        <rect x="64" y="14" width="16" height="76" fill="#334155"/>
        <line x1="61" y1="70" x2="61" y2="88" stroke="#ff922b" stroke-width="5"/>
        <circle cx="92" cy="48" r="14" fill="#15aabf" opacity="0.45"/>
        <text x="118" y="44" fill="#74c0fc" font-size="11" font-family="monospace" font-weight="bold">${isEn ? '⚠ SEEPAGE / CUT REBAR' : '⚠ 防水不足暗渗 / 破坏结构'}</text>
        <text x="118" y="64" fill="#99e9f2" font-size="10" font-family="monospace">${isEn ? 'Wicks Through Masonry' : '水汽穿墙起皮或结构受损'}</text>
      </svg>`;
}

function initStudioApp() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialModeParam = urlParams.get('mode');
  const initialViewMode = ['surface', 'plumbing', 'hazard'].includes(initialModeParam)
    ? initialModeParam
    : 'plumbing';
  const explicitNodeParam = urlParams.get('node');
  const resolvedStartNode = getNodeById(explicitNodeParam)?.id || 'basin-straight-pipe';

  const checklistStore = new ChecklistStore();
  const quizEngine = new DetectiveQuizEngine();
  const soundFx = new LabSoundFX();

  const uiState = {
    lang: resolveInitialLang(),
    query: '',
    zone: 'all',
    category: 'all',
    severity: 'all',
    rightTab: 'dossier',
    selectedNodeId: resolvedStartNode,
    studioTheme: 'vellum',
    wideStage: false,
    roomTempC: 22,
    tourTimer: null,
    tourIndex: 0
  };

  checklistStore.setLang(uiState.lang);

  // DOM References
  const workspaceGrid = document.getElementById('workspaceGrid');
  const wideStageBtn = document.getElementById('wideStageBtn');
  const viewportContainer = document.getElementById('viewportContainer');
  const stagePane = document.getElementById('stagePane');
  const pinTooltip = document.getElementById('pinTooltip');
  const stageStatusCaption = document.getElementById('stageStatusCaption');

  const sealTopText = document.getElementById('sealTopText');
  const sealBotText = document.getElementById('sealBotText');
  const appMainTitle = document.getElementById('appMainTitle');
  const modeSurfaceBtn = document.getElementById('modeSurfaceBtn');
  const modePlumbingBtn = document.getElementById('modePlumbingBtn');
  const modeHazardBtn = document.getElementById('modeHazardBtn');
  const checklistBtnText = document.getElementById('checklistBtnText');
  const langToggleBtn = document.getElementById('langToggleBtn');
  const studioThemeBtn = document.getElementById('studioThemeBtn');

  const searchKickerText = document.getElementById('searchKickerText');
  const symptomSearchInput = document.getElementById('symptomSearchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const symptomChips = document.getElementById('symptomChips');
  const zoneTabs = document.getElementById('zoneTabs');
  const zoneAllBtn = document.getElementById('zoneAllBtn');
  const zoneBathBtn = document.getElementById('zoneBathBtn');
  const zoneKitchenBtn = document.getElementById('zoneKitchenBtn');
  const zoneLivingBtn = document.getElementById('zoneLivingBtn');
  const categorySelect = document.getElementById('categorySelect');
  const severitySelect = document.getElementById('severitySelect');
  const nodeCountLabel = document.getElementById('nodeCountLabel');
  const nodeDirectoryList = document.getElementById('nodeDirectoryList');

  const modeBtns = document.querySelectorAll('.mode-btn[data-view-mode]');
  const compareBtns = document.querySelectorAll('.compare-opt[data-compare]');
  const cmpDefectBtn = document.getElementById('cmpDefectBtn');
  const cmpStandardBtn = document.getElementById('cmpStandardBtn');
  const camChips = document.querySelectorAll('.cam-chip[data-cam-zone]');
  const guidedTourBtn = document.getElementById('guidedTourBtn');
  const soundMuteBtn = document.getElementById('soundMuteBtn');
  const camOverviewBtn = document.getElementById('camOverviewBtn');
  const camBathBtn = document.getElementById('camBathBtn');
  const camKitchenBtn = document.getElementById('camKitchenBtn');
  const camLivingBtn = document.getElementById('camLivingBtn');
  const legVeto = document.getElementById('legVeto');
  const legHigh = document.getElementById('legHigh');
  const legMed = document.getElementById('legMed');
  const legLow = document.getElementById('legLow');

  // Stress-Test Dock DOM
  const stressDockTitle = document.getElementById('stressDockTitle');
  const stressFlushBtn = document.getElementById('stressFlushBtn');
  const stressFlueBtn = document.getElementById('stressFlueBtn');
  const stressTempLabel = document.getElementById('stressTempLabel');
  const roomTempSlider = document.getElementById('roomTempSlider');
  const roomTempVal = document.getElementById('roomTempVal');
  const hchoGaugeBadge = document.getElementById('hchoGaugeBadge');

  const tabDossierBtn = document.getElementById('tabDossierBtn');
  const tabChecklistBtn = document.getElementById('tabChecklistBtn');
  const checklistHeaderBtn = document.getElementById('checklistHeaderBtn');
  const headerScorePill = document.getElementById('headerScorePill');
  const dossierBody = document.getElementById('dossierBody');
  const checklistDrawer = document.getElementById('checklistDrawer');

  const scoreKickerText = document.getElementById('scoreKickerText');
  const houseNameInput = document.getElementById('houseNameInput');
  const checkedProgressText = document.getElementById('checkedProgressText');
  const scoreNumberDisplay = document.getElementById('scoreNumberDisplay');
  const gradeStampDisplay = document.getElementById('gradeStampDisplay');
  const verdictTitleDisplay = document.getElementById('verdictTitleDisplay');
  const verdictAdviceDisplay = document.getElementById('verdictAdviceDisplay');
  const negotiationTipDisplay = document.getElementById('negotiationTipDisplay');
  const checklistGroupsContainer = document.getElementById('checklistGroupsContainer');
  const exportPosterBtn = document.getElementById('exportPosterBtn');
  const copyReportBtn = document.getElementById('copyReportBtn');
  const downloadReportBtn = document.getElementById('downloadReportBtn');
  const resetChecklistBtn = document.getElementById('resetChecklistBtn');

  const quizToggleBtn = document.getElementById('quizToggleBtn');
  const quizHudPanel = document.getElementById('quizHudPanel');
  const quizCaseBadge = document.getElementById('quizCaseBadge');
  const quizScoreStat = document.getElementById('quizScoreStat');
  const quizTitle = document.getElementById('quizTitle');
  const quizPrompt = document.getElementById('quizPrompt');
  const quizClueTags = document.getElementById('quizClueTags');
  const quizFeedbackBox = document.getElementById('quizFeedbackBox');
  const quizHintBtn = document.getElementById('quizHintBtn');
  const quizPrevBtn = document.getElementById('quizPrevBtn');
  const quizNextBtn = document.getElementById('quizNextBtn');
  const quizCloseBtn = document.getElementById('quizCloseBtn');

  // Contributor Wizard Modal DOM
  const contributeOpenBtn = document.getElementById('contributeOpenBtn');
  const contributeModal = document.getElementById('contributeModal');
  const contribModalTitle = document.getElementById('contribModalTitle');
  const contribModalSub = document.getElementById('contribModalSub');
  const contribCloseBtn = document.getElementById('contribCloseBtn');
  const cfZone = document.getElementById('cfZone');
  const cfCategory = document.getElementById('cfCategory');
  const cfSeverity = document.getElementById('cfSeverity');
  const cfTitle = document.getElementById('cfTitle');
  const cfTitleEn = document.getElementById('cfTitleEn');
  const cfSymptoms = document.getElementById('cfSymptoms');
  const cfInspect = document.getElementById('cfInspect');
  const cfFix = document.getElementById('cfFix');
  const contribJsonPreview = document.getElementById('contribJsonPreview');
  const contribCopyJsonBtn = document.getElementById('contribCopyJsonBtn');
  const contribForkLink = document.getElementById('contribForkLink');
  const contribIssueLink = document.getElementById('contribIssueLink');

  const toastBanner = document.getElementById('toastBanner');

  const t = () => UI_STRINGS[uiState.lang] || UI_STRINGS.zh;
  const isEn = () => uiState.lang === 'en';

  let toastTimer = null;
  function showToast(msg) {
    toastBanner.textContent = msg;
    toastBanner.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBanner.classList.remove('is-shown'), 2600);
  }

  // Instantiate Three.js 3D Apartment Cutaway Scene
  let scene = null;
  try {
    scene = new HomeXrayScene(viewportContainer, {
      initialViewMode,
      initialCompareMode: 'defect',
      initialNodeId: uiState.selectedNodeId,
      flyOnInit: Boolean(explicitNodeParam),
      onNodeSelect: (node, meta = {}) => {
        if (!node) return;
        uiState.selectedNodeId = node.id;

        if (meta.spotTool) {
          soundFx.playSpotTool(node.toolType, scene?.compareMode === 'standard');
        }

        if (quizEngine.active) {
          quizEngine.submitNodeGuess(node.id, uiState.lang);
          renderQuizHud();
        }

        renderDirectory();
        renderDossier();
        if (uiState.rightTab !== 'dossier' && !quizEngine.active) {
          setRightTab('dossier');
        }
        updateStageCaption(node);
      },
      onNodeHover: (node, pos) => {
        if (!node || !pos) {
          pinTooltip.classList.remove('is-visible');
          return;
        }
        const titleTxt = isEn() ? node.shortTitleEn : node.shortTitle;
        const tagTxt = isEn() ? node.microTagEn : node.microTag;
        pinTooltip.innerHTML = `<strong>[${escapeHtml(node.code)}]</strong> ${escapeHtml(titleTxt)} · <em>${escapeHtml(tagTxt)}</em>`;
        pinTooltip.style.left = `${pos.x}px`;
        pinTooltip.style.top = `${pos.y}px`;
        pinTooltip.classList.add('is-visible');
      },
      onModeChange: ({ viewMode, compareMode }) => {
        stagePane.setAttribute('data-stage-mode', viewMode);
        modeBtns.forEach((b) =>
          b.classList.toggle('is-active', b.dataset.viewMode === viewMode)
        );
        compareBtns.forEach((b) =>
          b.classList.toggle('is-active', b.dataset.compare === compareMode)
        );
        syncHchoBadge();
        updateStageCaption(getNodeById(uiState.selectedNodeId));
      }
    });
    stagePane.setAttribute('data-stage-mode', initialViewMode);
    modeBtns.forEach((b) =>
      b.classList.toggle('is-active', b.dataset.viewMode === initialViewMode)
    );
  } catch (err) {
    viewportContainer.innerHTML = `<div style="padding:24px;color:#e7f5ff;">WebGL 3D Notice: ${escapeHtml(err.message)}</div>`;
  }

  function syncHchoBadge() {
    const mode = scene ? scene.compareMode : 'defect';
    const reading = computeFormaldehydeConcentration(uiState.roomTempC, mode);
    roomTempVal.textContent = `${reading.tempC}°C`;
    hchoGaugeBadge.setAttribute('data-level', reading.level);
    if (reading.overLimit) {
      hchoGaugeBadge.textContent = isEn()
        ? `HCHO ${reading.mgPerM3} (${reading.ratio}x!)`
        : `甲醛 ${reading.mgPerM3} (超${reading.ratio}倍!)`;
    } else {
      hchoGaugeBadge.textContent = isEn()
        ? `HCHO ${reading.mgPerM3} OK`
        : `甲醛 ${reading.mgPerM3} 达标`;
    }
    return reading;
  }

  // Guided Full-Apartment X-Ray Tour Controller
  function stopGuidedTour(silent = false) {
    if (!uiState.tourTimer) return;
    clearInterval(uiState.tourTimer);
    uiState.tourTimer = null;
    guidedTourBtn.classList.remove('is-touring');
    guidedTourBtn.textContent = t().tourStartBtn;
    if (!silent) {
      showToast(isEn() ? 'Guided Tour paused.' : '已暂停自动巡检。');
    }
  }

  function runTourStep() {
    const stop = GUIDED_TOUR_STOPS[uiState.tourIndex % GUIDED_TOUR_STOPS.length];
    if (!stop || !scene) return;
    scene.setCompareMode(stop.compareMode);
    scene.setViewMode(stop.viewMode);
    scene.selectNode(stop.nodeId, { fly: true, spotTool: true });
    stageStatusCaption.textContent = isEn() ? stop.captionEn : stop.captionZh;
    uiState.tourIndex = (uiState.tourIndex + 1) % GUIDED_TOUR_STOPS.length;
  }

  function toggleGuidedTour() {
    if (uiState.tourTimer) {
      stopGuidedTour();
      return;
    }
    if (quizEngine.active) {
      quizEngine.stop();
      renderQuizHud();
    }
    uiState.tourIndex = 0;
    guidedTourBtn.classList.add('is-touring');
    guidedTourBtn.textContent = t().tourStopBtn;
    runTourStep();
    uiState.tourTimer = setInterval(runTourStep, 4500);
  }

  function updateStageCaption(node) {
    if (!node || uiState.tourTimer) return;
    const isStd = scene && scene.compareMode === 'standard';
    if (isEn()) {
      stageStatusCaption.textContent = isStd
        ? `✓ [${node.code}] ${node.shortTitleEn} — Code Barrier Active`
        : `⚠ [${node.code}] ${node.shortTitleEn} — Click pin to Spot-Test`;
    } else {
      stageStatusCaption.textContent = isStd
        ? `✓ [${node.code}] ${node.shortTitle} · 合格阻断已生效`
        : `⚠ [${node.code}] ${node.shortTitle} · 点击圆点触发 3D 点检`;
    }
  }

  function setRightTab(tab) {
    uiState.rightTab = tab === 'checklist' ? 'checklist' : 'dossier';
    const isCheck = uiState.rightTab === 'checklist';
    tabDossierBtn.classList.toggle('is-active', !isCheck);
    tabDossierBtn.setAttribute('aria-selected', String(!isCheck));
    tabChecklistBtn.classList.toggle('is-active', isCheck);
    tabChecklistBtn.setAttribute('aria-selected', String(isCheck));
    checklistHeaderBtn.classList.toggle('is-active', isCheck);

    dossierBody.hidden = isCheck;
    checklistDrawer.hidden = !isCheck;
  }

  // Sync UI Chrome for Active Language
  function syncLanguageChrome() {
    const dict = t();
    document.documentElement.lang = isEn() ? 'en' : 'zh-CN';

    sealTopText.textContent = dict.sealTop;
    sealBotText.textContent = dict.sealBot;
    appMainTitle.textContent = dict.appTitle;
    modeSurfaceBtn.textContent = dict.modeSurface;
    modePlumbingBtn.textContent = dict.modePlumbing;
    modeHazardBtn.textContent = dict.modeHazard;
    wideStageBtn.textContent = uiState.wideStage ? dict.wideStageOn : dict.wideStageOff;
    checklistBtnText.textContent = dict.checklistBtn;
    quizToggleBtn.textContent = dict.quizBtn;
    contributeOpenBtn.textContent = dict.contributeBtn;
    langToggleBtn.textContent = dict.langToggle;
    studioThemeBtn.textContent =
      uiState.studioTheme === 'vellum' ? dict.themeNight : dict.themeDay;

    searchKickerText.textContent = isEn() ? 'SYMPTOM FILTER' : '症状反查';
    symptomSearchInput.placeholder = dict.searchPlaceholder;
    symptomChips.innerHTML = dict.quickChips
      .slice(0, 6)
      .map(
        (c) =>
          `<button type="button" class="symptom-chip ${uiState.query === c.query ? 'is-active' : ''}" data-query="${escapeHtml(c.query)}">${escapeHtml(c.label)}</button>`
      )
      .join('');

    zoneAllBtn.textContent = isEn() ? 'All' : '全部';
    zoneBathBtn.textContent = dict.zoneBath;
    zoneKitchenBtn.textContent = dict.zoneKitchen;
    zoneLivingBtn.textContent = isEn() ? 'Living' : '客卧';

    const prevCat = uiState.category;
    categorySelect.innerHTML = `<option value="all">${escapeHtml(isEn() ? 'All Categories' : '全部工程类别')}</option>`;
    for (const cat of CATEGORIES) {
      const count = ENRICHED_NODES.filter((n) => n.category === cat.id).length;
      const opt = document.createElement('option');
      opt.value = cat.id;
      opt.textContent = `${cat.icon} ${isEn() ? cat.labelEn : cat.label} (${count})`;
      categorySelect.appendChild(opt);
    }
    categorySelect.value = prevCat;

    const prevSev = uiState.severity;
    const sevLevels = ['致命一票否决', '高危隐患', '中度烦心', '低成本可修'];
    severitySelect.innerHTML =
      `<option value="all">${escapeHtml(isEn() ? 'All Risk' : '全部等级')}</option>` +
      sevLevels
        .map(
          (sv) =>
            `<option value="${escapeHtml(sv)}">${escapeHtml(isEn() ? SEVERITY_EN[sv] : sv)}</option>`
        )
        .join('');
    severitySelect.value = prevSev;

    guidedTourBtn.textContent = uiState.tourTimer ? dict.tourStopBtn : dict.tourStartBtn;
    camOverviewBtn.textContent = isEn() ? 'All' : '全景';
    camBathBtn.textContent = dict.zoneBath;
    camKitchenBtn.textContent = dict.zoneKitchen;
    camLivingBtn.textContent = isEn() ? 'Living' : '客卧';
    legVeto.textContent = dict.legendVeto;
    legHigh.textContent = dict.legendHigh;
    legMed.textContent = dict.legendMed;
    legLow.textContent = dict.legendLow;

    stressDockTitle.textContent = dict.stressDockTitle;
    stressFlushBtn.textContent = dict.stressFlushBtn;
    stressFlueBtn.textContent = dict.stressFlueBtn;
    stressTempLabel.textContent = dict.stressTempLabel;

    cmpDefectBtn.textContent = dict.compareDefect;
    cmpStandardBtn.textContent = dict.compareStandard;

    tabDossierBtn.textContent = isEn() ? '🔍 Spot-Inspect' : '🔍 节点点检';
    tabChecklistBtn.textContent = isEn() ? '📋 Scorecard' : '📋 15分钟打勾单';
    scoreKickerText.textContent = dict.scoreKicker;
    houseNameInput.placeholder = dict.housePlaceholder;
    exportPosterBtn.textContent = dict.exportPoster;
    copyReportBtn.textContent = dict.copyReport;
    downloadReportBtn.textContent = dict.downloadTxt;
    resetChecklistBtn.textContent = dict.resetChecklist;

    quizCloseBtn.textContent = dict.quizExit;
    quizHintBtn.textContent = dict.quizHint;
    quizPrevBtn.textContent = dict.quizPrev;
    quizNextBtn.textContent = dict.quizNext;

    contribModalTitle.textContent = dict.contribModalTitle;
    contribModalSub.textContent = dict.contribModalSub;

    syncHchoBadge();
    renderDirectory();
    renderDossier();
    renderChecklistDrawer();
    renderQuizHud();
    updateStageCaption(getNodeById(uiState.selectedNodeId));
  }

  // Render Ultra-Compact Single-Row Left Directory List
  function renderDirectory() {
    const dict = t();
    const matches = searchNodesBySymptom(uiState.query, {
      zone: uiState.zone,
      category: uiState.category,
      severity: uiState.severity
    });

    nodeCountLabel.textContent = `${matches.length} / ${ENRICHED_NODES.length}`;
    if (scene) {
      const allUnfiltered =
        !uiState.query &&
        uiState.zone === 'all' &&
        uiState.category === 'all' &&
        uiState.severity === 'all';
      scene.setVisibleNodeIds(allUnfiltered ? null : matches.map((m) => m.id));
    }

    if (matches.length === 0) {
      nodeDirectoryList.innerHTML = `
        <div class="dossier-block">
          <div class="block-label">${escapeHtml(dict.noMatchTitle)}</div>
        </div>
      `;
      return;
    }

    nodeDirectoryList.innerHTML = matches
      .map((n) => {
        const isSel = n.id === uiState.selectedNodeId;
        const status = checklistStore.getNodeStatus(n.id);
        const shortTxt = isEn() ? n.shortTitleEn : n.shortTitle;
        const tagTxt =
          status === 'defect'
            ? '⚠'
            : status === 'pass'
              ? '✓'
              : isEn()
                ? n.microTagEn
                : n.microTag;

        return `
          <button
            type="button"
            class="node-row-compact ${isSel ? 'is-selected' : ''}"
            data-node-id="${escapeHtml(n.id)}"
            data-severity="${escapeHtml(n.severityId)}"
            role="listitem"
          >
            <span class="sev-dot" data-sev="${escapeHtml(n.severityId)}"></span>
            <span class="row-code">${escapeHtml(n.code)}</span>
            <span class="row-short-title">${escapeHtml(shortTxt)}</span>
            <span class="row-micro-tag">${escapeHtml(tagTxt)}</span>
          </button>
        `;
      })
      .join('');
  }

  // Render Low-Text Tactile Sandbox Right Panel
  function renderDossier() {
    const dict = t();
    const node = getNodeById(uiState.selectedNodeId) || ENRICHED_NODES[0];
    const checkStatus = checklistStore.getNodeStatus(node.id);
    const isStandardMode = scene && scene.compareMode === 'standard';

    const zoneTxt = isEn() ? node.zoneLabelEn : node.zoneLabel;
    const sevTxt = isEn() ? node.severityEn : node.severity;
    const mainTitle = isEn() ? node.shortTitleEn : node.shortTitle;
    const pills = isEn() ? node.actionPillsEn : node.actionPills;
    const stepLabels = isEn() ? ['SPOT', 'RISK', 'FIX'] : ['点检', '症结', '处方'];

    const inspectTxt = isEn() ? node.inspect30sEn : node.inspect30s;
    const mechTxt = isEn() ? node.mechanismEn : node.mechanism;
    const stdTxt = isEn() ? node.standardSpecEn : node.standardSpec;
    const fixTxt = isEn() ? node.fixGuideEn : node.fixGuide;
    const costTxt = isEn() ? node.estimatedCostEn : node.estimatedCost;

    dossierBody.innerHTML = `
      <div class="dossier-header-card" style="padding:10px 11px;margin-bottom:10px;">
        <div class="dossier-top-meta">
          <span class="dossier-code-zone">[${escapeHtml(node.code)}] ${escapeHtml(zoneTxt)}</span>
          <span class="severity-badge" data-sev="${escapeHtml(node.severity)}">${escapeHtml(sevTxt)}</span>
        </div>
        <h2 class="dossier-title" style="font-size:15.5px;margin-bottom:6px;">${escapeHtml(mainTitle)}</h2>

        <div class="quick-mark-row" style="padding-top:6px;">
          <button
            type="button"
            class="mark-btn mark-defect ${checkStatus === 'defect' ? 'is-active' : ''}"
            data-dossier-mark="defect"
          >
            ${escapeHtml(checkStatus === 'defect' ? dict.markedDefect : dict.markDefect)}
          </button>
          <button
            type="button"
            class="mark-btn mark-pass ${checkStatus === 'pass' ? 'is-active' : ''}"
            data-dossier-mark="pass"
          >
            ${escapeHtml(checkStatus === 'pass' ? dict.markedPass : dict.markPass)}
          </button>
        </div>
      </div>

      <!-- 1. Interactive Blueprint Schematic & 3D Spot-Test Controls -->
      <div class="sandbox-card">
        <div class="schematic-box">
          ${buildBlueprintSchematicSvg(node, isStandardMode, isEn())}
        </div>
        <div class="sandbox-btn-grid">
          <button type="button" class="sandbox-ctrl-btn is-spot" id="spotInspectBtn">
            ${escapeHtml(dict.spotToolBtn)}
          </button>
          <button
            type="button"
            class="sandbox-ctrl-btn ${isStandardMode ? 'is-std-on' : 'is-def-on'}"
            id="dossierToggleCompareBtn"
          >
            ${escapeHtml(isStandardMode ? dict.btnShowDefect : dict.btnShowBarrier)}
          </button>
        </div>
      </div>

      <!-- 2. 3 Compact Visual Action Pills -->
      <div class="action-pills-stack">
        ${pills
          .map(
            (p, idx) => `
          <div class="visual-action-pill">
            <span>${escapeHtml(p)}</span>
            <span class="pill-step-tag">${escapeHtml(stepLabels[idx] || '')}</span>
          </div>`
          )
          .join('')}
      </div>

      <!-- 3. Collapsed Physics & Building Code Prose -->
      <details class="prose-drawer">
        <summary>${escapeHtml(dict.detailsToggle)}</summary>
        <div class="prose-mini-sec"><strong>30s:</strong> ${escapeHtml(inspectTxt)}</div>
        <div class="prose-mini-sec"><strong>Physics:</strong> ${escapeHtml(mechTxt)}</div>
        <div class="prose-mini-sec"><strong>Code:</strong> ${escapeHtml(stdTxt)}</div>
        <div class="prose-mini-sec"><strong>Fix (${escapeHtml(costTxt)}):</strong> ${escapeHtml(fixTxt)}</div>
      </details>
    `;

    dossierBody.querySelectorAll('[data-dossier-mark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        checklistStore.setNodeStatus(node.id, btn.getAttribute('data-dossier-mark'));
      });
    });

    const spotInspectBtn = document.getElementById('spotInspectBtn');
    if (spotInspectBtn && scene) {
      spotInspectBtn.addEventListener('click', () => {
        stopGuidedTour(true);
        scene.selectNode(node.id, { fly: true, autoSwitchView: true, spotTool: true });
      });
    }

    const toggleCompareBtn = document.getElementById('dossierToggleCompareBtn');
    if (toggleCompareBtn && scene) {
      toggleCompareBtn.addEventListener('click', () => {
        stopGuidedTour(true);
        const nextMode = scene.compareMode === 'standard' ? 'defect' : 'standard';
        scene.setCompareMode(nextMode);
        soundFx.playSpotTool(node.toolType, nextMode === 'standard');
        renderDossier();
      });
    }
  }

  // Render 15-Minute Viewing Scorecard & Checklist Drawer
  function renderChecklistDrawer() {
    const dict = t();
    const report = checklistStore.getReport(uiState.lang);

    headerScorePill.textContent = `${report.score} · ${report.grade}`;
    headerScorePill.style.color = report.verdictColor;

    if (document.activeElement !== houseNameInput) {
      houseNameInput.value = checklistStore.houseName;
    }
    checkedProgressText.textContent = `${report.checkedCount} / ${report.totalCount}`;
    scoreNumberDisplay.textContent = String(report.score);
    scoreNumberDisplay.style.color = report.verdictColor;
    gradeStampDisplay.textContent = `GRADE ${report.grade}`;
    gradeStampDisplay.style.color = report.verdictColor;
    verdictTitleDisplay.textContent = report.verdictTitle;
    verdictTitleDisplay.style.color = report.verdictColor;
    verdictAdviceDisplay.textContent = report.verdictAdvice;
    negotiationTipDisplay.textContent = `💡 ${report.negotiationTip}`;

    checklistGroupsContainer.innerHTML = CATEGORIES.map((cat) => {
      const catNodes = ENRICHED_NODES.filter((n) => n.category === cat.id);
      const catLabel = isEn() ? cat.labelEn : cat.label;
      const rowsHtml = catNodes
        .map((n) => {
          const st = checklistStore.getNodeStatus(n.id);
          const titleTxt = isEn() ? n.shortTitleEn : n.shortTitle;
          return `
            <div class="checklist-row">
              <div class="checklist-row-label" data-jump-node="${escapeHtml(n.id)}">
                <strong>[${escapeHtml(n.code)}]</strong> ${escapeHtml(titleTxt)}
              </div>
              <div class="checklist-mini-btns">
                <button
                  type="button"
                  class="mini-check-btn ${st === 'defect' ? 'is-defect' : ''}"
                  data-check-node="${escapeHtml(n.id)}"
                  data-check-val="defect"
                >${escapeHtml(dict.miniDefect)}</button>
                <button
                  type="button"
                  class="mini-check-btn ${st === 'pass' ? 'is-pass' : ''}"
                  data-check-node="${escapeHtml(n.id)}"
                  data-check-val="pass"
                >${escapeHtml(dict.miniPass)}</button>
              </div>
            </div>
          `;
        })
        .join('');

      return `
        <div class="checklist-group">
          <div class="checklist-group-title">${escapeHtml(cat.icon)} ${escapeHtml(catLabel)} (${catNodes.length})</div>
          ${rowsHtml}
        </div>
      `;
    }).join('');
  }

  function renderQuizHud() {
    const st = quizEngine.getState();
    quizToggleBtn.classList.toggle('is-active', st.active);
    quizHudPanel.classList.toggle('is-open', st.active);
    if (!st.active || !st.quiz) return;

    const solvedTag = st.isCurrentSolved ? '✓' : '';
    quizCaseBadge.textContent = `${st.quiz.caseCode}/0${st.totalCases} ${solvedTag}`;
    quizScoreStat.textContent = `${st.totalScore} pts · ${st.accuracyPercent}%`;
    quizTitle.textContent = isEn() ? st.quiz.titleEn : st.quiz.title;
    quizPrompt.textContent = isEn() ? st.quiz.promptEn : st.quiz.prompt;
    const tags = isEn() ? st.quiz.clueTagsEn : st.quiz.clueTags;
    quizClueTags.innerHTML = tags
      .map((tag) => `<span class="clue-tag"># ${escapeHtml(tag)}</span>`)
      .join('');

    if (st.lastFeedback) {
      quizFeedbackBox.hidden = false;
      quizFeedbackBox.className = `quiz-feedback-box ${st.lastFeedback.correct ? 'is-correct' : 'is-wrong'}`;
      const msg = isEn() ? st.lastFeedback.messageEn : st.lastFeedback.message;
      quizFeedbackBox.innerHTML = `<strong>${st.lastFeedback.correct ? '🎯 ' : '🔎 '}${escapeHtml(msg)}</strong>`;
    } else {
      quizFeedbackBox.hidden = true;
    }
  }

  function updateContributorPreview() {
    const draft = buildContributedNodeDraft({
      zone: cfZone.value,
      category: cfCategory.value,
      severity: cfSeverity.value,
      title: cfTitle.value,
      titleEn: cfTitleEn.value,
      symptoms: cfSymptoms.value,
      inspect30s: cfInspect.value,
      fixGuide: cfFix.value,
      estimatedCost: cfFix.value
    });
    contribJsonPreview.textContent = draft.jsonSnippet;
    contribForkLink.href = draft.forkEditUrl;
    contribIssueLink.href = draft.issueUrl;
    return draft;
  }

  // =========================================================================
  // Event Listeners (Including New Hands-On 3D Physics Stress Tests!)
  // =========================================================================
  wideStageBtn.addEventListener('click', () => {
    uiState.wideStage = !uiState.wideStage;
    workspaceGrid.classList.toggle('is-wide-stage', uiState.wideStage);
    wideStageBtn.classList.toggle('is-active', uiState.wideStage);
    wideStageBtn.textContent = uiState.wideStage ? t().wideStageOn : t().wideStageOff;
    setTimeout(() => {
      if (scene) scene.resize();
    }, 240);
  });

  soundMuteBtn.addEventListener('click', () => {
    const muted = soundFx.toggleMute();
    soundMuteBtn.textContent = muted ? '🔇' : '🔊';
  });

  // 1. Upstairs Toilet Flush Siphon Stress Test
  stressFlushBtn.addEventListener('click', () => {
    stopGuidedTour(true);
    if (!scene) return;
    const isStd = scene.compareMode === 'standard';
    scene.triggerFlushSiphon();
    soundFx.playFlushSiphon(isStd);
    stressFlushBtn.classList.add('is-pulsing');
    setTimeout(() => stressFlushBtn.classList.remove('is-pulsing'), 1800);

    stageStatusCaption.textContent = isStd
      ? isEn()
        ? '✓ SIPHON TEST: -420 Pa Suction Held by 50mm Water Traps — 0% Sewer Gas Leak!'
        : '✓ 冲水虹吸实测：-420 Pa 负压下 50mm 深水封稳固阻断 · 0 沼气外溢！'
      : isEn()
        ? '⚠ SIPHON FAILURE: -420 Pa Stack Suction Pulled Traps Dry — H2S Bursting Out!'
        : '⚠ 冲水虹吸破封：立管负压瞬间抽干浅水封 · 厨卫沼气多点喷涌！（切右侧标准模式再试）';
  });

  // 2. Neighbor Wok Smoke Public Flue Surge Stress Test
  stressFlueBtn.addEventListener('click', () => {
    stopGuidedTour(true);
    if (!scene) return;
    const isStd = scene.compareMode === 'standard';
    scene.triggerFlueSmokeSurge();
    soundFx.playFlueWhoosh(isStd);
    stressFlueBtn.classList.add('is-pulsing');
    setTimeout(() => stressFlueBtn.classList.remove('is-pulsing'), 1800);

    stageStatusCaption.textContent = isStd
      ? isEn()
        ? '✓ FLUE TEST: +380 Pa Peak Smoke Blocked by Spring Metal Check Damper!'
        : '✓ 晚高峰排烟实测：金属止逆阀啪嗒闭合锁死 · 邻家辣椒油烟 0 倒灌！'
      : isEn()
        ? '⚠ FLUE BACKFLOW: +380 Pa Neighbor Wok Smoke Blasting Into Kitchen Plenum!'
        : '⚠ 烟道倒灌实况：+380 Pa 高压油烟顺无阀墙洞灌满厨房！（切标准模式听阀门闭合）';
  });

  // 3. Closed-Room Temperature Formaldehyde Off-Gassing Slider (16°C -> 38°C)
  roomTempSlider.addEventListener('input', () => {
    stopGuidedTour(true);
    uiState.roomTempC = Number(roomTempSlider.value);
    const reading = scene
      ? scene.setRoomTemperature(uiState.roomTempC, { autoHazardView: true })
      : computeFormaldehydeConcentration(uiState.roomTempC, 'defect');
    syncHchoBadge();
    if (reading.overLimit) {
      soundFx.playThermalTick(reading.ratio);
    }
    stageStatusCaption.textContent = reading.overLimit
      ? isEn()
        ? `☣ ${reading.tempC}°C Closed Room: HCHO ${reading.mgPerM3} mg/m³ (${reading.ratio}x over 0.08 limit!)`
        : `☣ 关窗 ${reading.tempC}°C 实测：串串房板材甲醛飙至 ${reading.mgPerM3} mg/m³（超国标 ${reading.ratio} 倍！）`
      : isEn()
        ? `✓ ${reading.tempC}°C Closed Room: HCHO ${reading.mgPerM3} mg/m³ (Within ≤0.08 Safe Limit)`
        : `✓ 关窗 ${reading.tempC}°C 实测：室内甲醛 ${reading.mgPerM3} mg/m³（符合 ≤0.08 安全国标）`;
  });

  langToggleBtn.addEventListener('click', () => {
    uiState.lang = uiState.lang === 'zh' ? 'en' : 'zh';
    checklistStore.setLang(uiState.lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, uiState.lang);
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('lang', uiState.lang);
      window.history.replaceState({}, '', nextUrl);
    } catch {
      // Ignore history/storage restrictions
    }
    syncLanguageChrome();
  });

  guidedTourBtn.addEventListener('click', toggleGuidedTour);

  symptomSearchInput.addEventListener('input', () => {
    uiState.query = symptomSearchInput.value;
    searchClearBtn.classList.toggle('is-visible', Boolean(uiState.query));
    symptomChips.querySelectorAll('.symptom-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.query === uiState.query.trim());
    });
    renderDirectory();
  });

  searchClearBtn.addEventListener('click', () => {
    symptomSearchInput.value = '';
    uiState.query = '';
    searchClearBtn.classList.remove('is-visible');
    symptomChips.querySelectorAll('.symptom-chip').forEach((c) => c.classList.remove('is-active'));
    renderDirectory();
  });

  symptomChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.symptom-chip');
    if (!chip) return;
    stopGuidedTour(true);
    const q = chip.dataset.query || '';
    const nextQ = uiState.query === q ? '' : q;
    symptomSearchInput.value = nextQ;
    uiState.query = nextQ;
    searchClearBtn.classList.toggle('is-visible', Boolean(nextQ));
    symptomChips.querySelectorAll('.symptom-chip').forEach((c) => {
      c.classList.toggle('is-active', c.dataset.query === nextQ && Boolean(nextQ));
    });
    renderDirectory();
    const firstHit = searchNodesBySymptom(nextQ, {
      zone: uiState.zone,
      category: uiState.category,
      severity: uiState.severity
    })[0];
    if (firstHit && scene) {
      scene.selectNode(firstHit.id, { fly: true, autoSwitchView: true, spotTool: true });
    }
  });

  zoneTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.zone-tab');
    if (!tab) return;
    stopGuidedTour(true);
    uiState.zone = tab.dataset.zone || 'all';
    zoneTabs.querySelectorAll('.zone-tab').forEach((tEl) => {
      tEl.classList.toggle('is-active', tEl.dataset.zone === uiState.zone);
    });
    camChips.forEach((c) => {
      c.classList.toggle('is-active', c.dataset.camZone === uiState.zone);
    });
    if (scene) scene.focusZone(uiState.zone);
    renderDirectory();
  });

  categorySelect.addEventListener('change', () => {
    uiState.category = categorySelect.value;
    renderDirectory();
  });

  severitySelect.addEventListener('change', () => {
    uiState.severity = severitySelect.value;
    renderDirectory();
  });

  nodeDirectoryList.addEventListener('click', (e) => {
    const card = e.target.closest('.node-row-compact');
    if (!card) return;
    stopGuidedTour(true);
    const nodeId = card.dataset.nodeId;
    uiState.selectedNodeId = nodeId;
    if (scene) {
      scene.selectNode(nodeId, {
        fly: true,
        autoSwitchView: !quizEngine.active,
        spotTool: true
      });
    } else {
      renderDirectory();
      renderDossier();
    }
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopGuidedTour(true);
      if (scene) scene.setViewMode(btn.dataset.viewMode);
    });
  });

  compareBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopGuidedTour(true);
      const c = btn.dataset.compare;
      if (scene) {
        scene.setCompareMode(c);
        const curNode = getNodeById(uiState.selectedNodeId);
        if (curNode) soundFx.playSpotTool(curNode.toolType, c === 'standard');
        renderDossier();
      }
    });
  });

  camChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      stopGuidedTour(true);
      const z = chip.dataset.camZone;
      camChips.forEach((c) => c.classList.toggle('is-active', c === chip));
      if (scene) scene.focusZone(z);
    });
  });

  tabDossierBtn.addEventListener('click', () => setRightTab('dossier'));
  tabChecklistBtn.addEventListener('click', () => setRightTab('checklist'));
  checklistHeaderBtn.addEventListener('click', () => {
    if (uiState.wideStage) wideStageBtn.click();
    setRightTab(uiState.rightTab === 'checklist' ? 'dossier' : 'checklist');
  });

  houseNameInput.addEventListener('input', () => {
    checklistStore.setHouseName(houseNameInput.value);
  });

  checklistGroupsContainer.addEventListener('click', (e) => {
    const checkBtn = e.target.closest('[data-check-node]');
    if (checkBtn) {
      checklistStore.setNodeStatus(
        checkBtn.getAttribute('data-check-node'),
        checkBtn.getAttribute('data-check-val')
      );
      return;
    }
    const jumpEl = e.target.closest('[data-jump-node]');
    if (jumpEl) {
      stopGuidedTour(true);
      const nid = jumpEl.getAttribute('data-jump-node');
      uiState.selectedNodeId = nid;
      if (scene) scene.selectNode(nid, { fly: true, autoSwitchView: true, spotTool: true });
      renderDirectory();
      renderDossier();
    }
  });

  exportPosterBtn.addEventListener('click', () => {
    const report = checklistStore.getReport(uiState.lang);
    const dataUrl = renderScorecardPosterDataUrl(report, { lang: uiState.lang });
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `TouBi-Home-XRay-Scorecard-${report.inspectDate}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(isEn() ? '🖼️ Exported 2x PNG Scorecard!' : '🖼️ 已导出 2x 高清体检海报 (PNG)！');
  });

  copyReportBtn.addEventListener('click', async () => {
    const report = checklistStore.getReport(uiState.lang);
    try {
      await navigator.clipboard.writeText(report.plainTextReport);
      showToast(isEn() ? 'Copied report!' : '已复制看房报告！');
    } catch {
      showToast(isEn() ? 'Use Save .txt' : '请点击导出 .txt');
    }
  });

  downloadReportBtn.addEventListener('click', () => {
    const report = checklistStore.getReport(uiState.lang);
    const blob = new Blob([report.plainTextReport], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TouBi-Inspection-Report-${report.inspectDate}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  resetChecklistBtn.addEventListener('click', () => {
    checklistStore.resetAll();
  });

  checklistStore.subscribe(() => {
    renderDirectory();
    renderDossier();
    renderChecklistDrawer();
  });

  quizToggleBtn.addEventListener('click', () => {
    stopGuidedTour(true);
    if (quizEngine.active) {
      quizEngine.stop();
    } else {
      quizEngine.start();
      if (scene) {
        scene.setCompareMode('defect');
        scene.resetOverview();
      }
    }
    renderQuizHud();
  });

  quizCloseBtn.addEventListener('click', () => {
    quizEngine.stop();
    renderQuizHud();
  });

  quizHintBtn.addEventListener('click', () => {
    const q = quizEngine.getCurrentQuiz();
    if (q && scene) {
      scene.setViewMode(q.recommendedView || 'plumbing');
      const targetNode = getNodeById(q.primaryTargetId);
      if (targetNode) scene.focusZone(targetNode.zone);
    }
  });

  quizPrevBtn.addEventListener('click', () => {
    quizEngine.prevCase();
    if (scene) scene.resetOverview();
    renderQuizHud();
  });

  quizNextBtn.addEventListener('click', () => {
    quizEngine.nextCase();
    if (scene) scene.resetOverview();
    renderQuizHud();
  });

  contributeOpenBtn.addEventListener('click', () => {
    updateContributorPreview();
    contributeModal.hidden = false;
  });

  contribCloseBtn.addEventListener('click', () => {
    contributeModal.hidden = true;
  });

  contributeModal.addEventListener('click', (e) => {
    if (e.target === contributeModal) contributeModal.hidden = true;
  });

  [cfZone, cfCategory, cfSeverity, cfTitle, cfTitleEn, cfSymptoms, cfInspect, cfFix].forEach(
    (el) => el.addEventListener('input', updateContributorPreview)
  );

  contribCopyJsonBtn.addEventListener('click', async () => {
    const draft = updateContributorPreview();
    try {
      await navigator.clipboard.writeText(draft.jsonSnippet);
      showToast(isEn() ? 'Copied JSON!' : '已复制标准 JSON！');
    } catch {
      showToast('Copy failed');
    }
  });

  studioThemeBtn.addEventListener('click', () => {
    uiState.studioTheme = uiState.studioTheme === 'vellum' ? 'blueprint' : 'vellum';
    document.documentElement.setAttribute('data-studio-theme', uiState.studioTheme);
    studioThemeBtn.textContent =
      uiState.studioTheme === 'vellum' ? t().themeNight : t().themeDay;
  });

  // Initial Sync & Render
  syncLanguageChrome();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initStudioApp);
} else {
  initStudioApp();
}
