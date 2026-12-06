import {
  CATEGORIES,
  ENRICHED_NODES,
  UI_STRINGS,
  SEVERITY_EN,
  getNodeById,
  searchNodesBySymptom
} from './data/index.js';
import { HomeXrayScene } from './scene/xray-scene.js';
import { ChecklistStore } from './ui/checklist-store.js';
import { DetectiveQuizEngine } from './ui/quiz-engine.js';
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

  const uiState = {
    lang: resolveInitialLang(),
    query: '',
    zone: 'all',
    category: 'all',
    severity: 'all',
    rightTab: 'dossier',
    selectedNodeId: resolvedStartNode,
    studioTheme: 'vellum',
    tourTimer: null,
    tourIndex: 0
  };

  checklistStore.setLang(uiState.lang);

  // DOM References
  const viewportContainer = document.getElementById('viewportContainer');
  const stagePane = document.getElementById('stagePane');
  const pinTooltip = document.getElementById('pinTooltip');
  const stageStatusCaption = document.getElementById('stageStatusCaption');

  const sealTopText = document.getElementById('sealTopText');
  const sealBotText = document.getElementById('sealBotText');
  const appMainTitle = document.getElementById('appMainTitle');
  const appSubTitle = document.getElementById('appSubTitle');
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
  const camOverviewBtn = document.getElementById('camOverviewBtn');
  const camBathBtn = document.getElementById('camBathBtn');
  const camKitchenBtn = document.getElementById('camKitchenBtn');
  const camLivingBtn = document.getElementById('camLivingBtn');
  const legVeto = document.getElementById('legVeto');
  const legHigh = document.getElementById('legHigh');
  const legMed = document.getElementById('legMed');
  const legLow = document.getElementById('legLow');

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
      onNodeSelect: (node) => {
        if (!node) return;
        uiState.selectedNodeId = node.id;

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
        const titleTxt = isEn() ? node.titleEn : node.title;
        const sevTxt = isEn() ? node.severityEn : node.severity;
        pinTooltip.innerHTML = `<strong>[${escapeHtml(node.code)}]</strong> ${escapeHtml(titleTxt)} · <em>${escapeHtml(sevTxt)}</em>`;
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

  // Guided Full-Apartment X-Ray Tour Controller
  function stopGuidedTour(silent = false) {
    if (!uiState.tourTimer) return;
    clearInterval(uiState.tourTimer);
    uiState.tourTimer = null;
    guidedTourBtn.classList.remove('is-touring');
    guidedTourBtn.textContent = t().tourStartBtn;
    if (!silent) {
      showToast(isEn() ? 'Guided X-Ray Tour paused.' : '已暂停全屋自动巡检漫游。');
    }
  }

  function runTourStep() {
    const stop = GUIDED_TOUR_STOPS[uiState.tourIndex % GUIDED_TOUR_STOPS.length];
    if (!stop || !scene) return;
    scene.setCompareMode(stop.compareMode);
    scene.setViewMode(stop.viewMode);
    scene.selectNode(stop.nodeId, { fly: true });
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
    showToast(
      isEn()
        ? '▶ Guided X-Ray Tour: Bathroom -> Kitchen -> Flip-Rental Bedroom'
        : '▶ 全屋自动透视巡检启动：卫生间沉箱 -> 厨房烟道 -> 串串房热力 -> 承重结构'
    );
  }

  function updateStageCaption(node) {
    if (!node || uiState.tourTimer) return;
    const isStd = scene && scene.compareMode === 'standard';
    if (isEn()) {
      stageStatusCaption.textContent = isStd
        ? `✓ Code-Compliant Seal Active: [${node.code}] ${node.titleEn} (Particle Plume Contained)`
        : `⚠ Live Defect Plume: [${node.code}] ${node.titleEn} (${node.zoneLabelEn})`;
    } else {
      stageStatusCaption.textContent = isStd
        ? `✓ 标准合格构造对照：${node.code} ${node.title}（50mm水封/止逆/防水阻断流场已激活）`
        : `⚠ 偷工减料缺陷实况：${node.code} ${node.title}（${node.zoneLabel} · 点击上方按钮可切换合格构造对比）`;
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

  // Sync Static UI Chrome & Filter Dropdowns for Active Language
  function syncLanguageChrome() {
    const dict = t();
    document.documentElement.lang = isEn() ? 'en' : 'zh-CN';

    sealTopText.textContent = dict.sealTop;
    sealBotText.textContent = dict.sealBot;
    appMainTitle.textContent = dict.appTitle;
    appSubTitle.textContent = dict.appSubtitle;
    modeSurfaceBtn.textContent = dict.modeSurface;
    modePlumbingBtn.textContent = dict.modePlumbing;
    modeHazardBtn.textContent = dict.modeHazard;
    checklistBtnText.textContent = dict.checklistBtn;
    quizToggleBtn.textContent = dict.quizBtn;
    contributeOpenBtn.textContent = dict.contributeBtn;
    langToggleBtn.textContent = dict.langToggle;
    studioThemeBtn.textContent =
      uiState.studioTheme === 'vellum' ? dict.themeNight : dict.themeDay;

    searchKickerText.textContent = dict.searchKicker;
    symptomSearchInput.placeholder = dict.searchPlaceholder;
    symptomChips.innerHTML = dict.quickChips
      .map(
        (c) =>
          `<button type="button" class="symptom-chip ${uiState.query === c.query ? 'is-active' : ''}" data-query="${escapeHtml(c.query)}">${escapeHtml(c.label)}</button>`
      )
      .join('');

    zoneAllBtn.textContent = dict.zoneAll;
    zoneBathBtn.textContent = dict.zoneBath;
    zoneKitchenBtn.textContent = dict.zoneKitchen;
    zoneLivingBtn.textContent = dict.zoneLiving;

    const prevCat = uiState.category;
    categorySelect.innerHTML = `<option value="all">${escapeHtml(dict.catAll)}</option>`;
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
      `<option value="all">${escapeHtml(dict.sevAll)}</option>` +
      sevLevels
        .map(
          (sv) =>
            `<option value="${escapeHtml(sv)}">${escapeHtml(isEn() ? SEVERITY_EN[sv] : sv)}</option>`
        )
        .join('');
    severitySelect.value = prevSev;

    guidedTourBtn.textContent = uiState.tourTimer ? dict.tourStopBtn : dict.tourStartBtn;
    camOverviewBtn.textContent = dict.camOverview;
    camBathBtn.textContent = dict.camBath;
    camKitchenBtn.textContent = dict.camKitchen;
    camLivingBtn.textContent = dict.camLiving;
    legVeto.textContent = dict.legendVeto;
    legHigh.textContent = dict.legendHigh;
    legMed.textContent = dict.legendMed;
    legLow.textContent = dict.legendLow;

    cmpDefectBtn.textContent = dict.compareDefect;
    cmpStandardBtn.textContent = dict.compareStandard;

    tabDossierBtn.textContent = dict.tabDossier;
    tabChecklistBtn.textContent = dict.tabChecklist;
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

    renderDirectory();
    renderDossier();
    renderChecklistDrawer();
    renderQuizHud();
    updateStageCaption(getNodeById(uiState.selectedNodeId));
  }

  // Render Left Directory List
  function renderDirectory() {
    const dict = t();
    const matches = searchNodesBySymptom(uiState.query, {
      zone: uiState.zone,
      category: uiState.category,
      severity: uiState.severity
    });

    nodeCountLabel.textContent = `${matches.length} / ${ENRICHED_NODES.length} ${dict.nodeCountSuffix}`;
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
          <p>${escapeHtml(dict.noMatchBody)}</p>
        </div>
      `;
      return;
    }

    nodeDirectoryList.innerHTML = matches
      .map((n) => {
        const isSel = n.id === uiState.selectedNodeId;
        const status = checklistStore.getNodeStatus(n.id);
        const statusPill =
          status === 'defect'
            ? `<span class="check-mark-pill is-defect">⚠ ${escapeHtml(dict.miniDefect)}</span>`
            : status === 'pass'
              ? `<span class="check-mark-pill is-pass">✓ ${escapeHtml(dict.miniPass)}</span>`
              : '';
        const zoneTxt = isEn() ? n.zoneLabelEn : n.zoneLabel;
        const sevTxt = isEn() ? n.severityEn : n.severity;
        const titleTxt = isEn() ? n.titleEn : n.title;
        const catTxt = isEn() ? n.categoryLabelEn : n.categoryLabel;

        return `
          <button
            type="button"
            class="node-card ${isSel ? 'is-selected' : ''}"
            data-node-id="${escapeHtml(n.id)}"
            data-severity="${escapeHtml(n.severityId)}"
            role="listitem"
          >
            <div class="node-card-top">
              <span class="node-code">${escapeHtml(n.code)} · ${escapeHtml(zoneTxt)}</span>
              <span class="severity-badge" data-sev="${escapeHtml(n.severity)}">${escapeHtml(sevTxt)}</span>
            </div>
            <div class="node-card-title">${escapeHtml(titleTxt)}</div>
            <div class="node-card-meta">
              <span>${escapeHtml(catTxt)}</span>
              ${statusPill}
            </div>
          </button>
        `;
      })
      .join('');
  }

  // Render Right Node Dossier
  function renderDossier() {
    const dict = t();
    const node = getNodeById(uiState.selectedNodeId) || ENRICHED_NODES[0];
    const checkStatus = checklistStore.getNodeStatus(node.id);
    const isStandardMode = scene && scene.compareMode === 'standard';

    const zoneTxt = isEn() ? node.zoneLabelEn : node.zoneLabel;
    const catTxt = isEn() ? node.categoryLabelEn : node.categoryLabel;
    const sevTxt = isEn() ? node.severityEn : node.severity;
    const mainTitle = isEn() ? node.titleEn : node.title;
    const subTitle = isEn() ? node.title : node.titleEn;
    const inspectTxt = isEn() ? node.inspect30sEn : node.inspect30s;
    const mechTxt = isEn() ? node.mechanismEn : node.mechanism;
    const stdTxt = isEn() ? node.standardSpecEn : node.standardSpec;
    const fixTxt = isEn() ? node.fixGuideEn : node.fixGuide;
    const costTxt = isEn() ? node.estimatedCostEn : node.estimatedCost;

    dossierBody.innerHTML = `
      <div class="dossier-header-card">
        <div class="dossier-top-meta">
          <span class="dossier-code-zone">[${escapeHtml(node.code)}] ${escapeHtml(zoneTxt)} · ${escapeHtml(catTxt)}</span>
          <span class="severity-badge" data-sev="${escapeHtml(node.severity)}">${escapeHtml(sevTxt)}</span>
        </div>
        <h2 class="dossier-title">${escapeHtml(mainTitle)}</h2>
        <div class="dossier-title-en">${escapeHtml(subTitle)}</div>
        ${node.hotTopic ? `<div class="hot-topic-tag">🔥 ${escapeHtml(node.hotTopic)}</div>` : ''}

        <div class="quick-mark-row">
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

      <div class="dossier-block is-highlight">
        <div class="block-label">
          <span>${escapeHtml(dict.secTest)}</span>
          <span>⏱ 30s TEST</span>
        </div>
        <p>${escapeHtml(inspectTxt)}</p>
      </div>

      <div class="dossier-block">
        <div class="block-label">
          <span>${escapeHtml(dict.secPhysics)}</span>
          <span>PHYSICS</span>
        </div>
        <p>${escapeHtml(mechTxt)}</p>
      </div>

      <div class="dossier-block is-standard">
        <div class="block-label">
          <span>${escapeHtml(dict.secStandard)}</span>
          <button type="button" class="inline-link-btn" id="dossierToggleCompareBtn">
            ${escapeHtml(isStandardMode ? dict.btnShowDefect : dict.btnShowBarrier)}
          </button>
        </div>
        <p>${escapeHtml(stdTxt)}</p>
      </div>

      <div class="dossier-block is-fix">
        <div class="block-label">
          <span>${escapeHtml(dict.secFix)}</span>
          <span>REMEDY</span>
        </div>
        <p>${escapeHtml(fixTxt)}</p>
        <div class="cost-banner">${escapeHtml(dict.costPrefix)}${escapeHtml(costTxt)}</div>
      </div>
    `;

    dossierBody.querySelectorAll('[data-dossier-mark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mark = btn.getAttribute('data-dossier-mark');
        checklistStore.setNodeStatus(node.id, mark);
        showToast(
          isEn()
            ? `Updated viewing scorecard for [${node.code}]`
            : `已更新看房打勾清单：${node.code} ${node.title}`
        );
      });
    });

    const toggleCompareBtn = document.getElementById('dossierToggleCompareBtn');
    if (toggleCompareBtn && scene) {
      toggleCompareBtn.addEventListener('click', () => {
        stopGuidedTour(true);
        scene.setCompareMode(scene.compareMode === 'standard' ? 'defect' : 'standard');
        renderDossier();
      });
    }
  }

  // Render 15-Minute Viewing Scorecard & Checklist Drawer
  function renderChecklistDrawer() {
    const dict = t();
    const report = checklistStore.getReport(uiState.lang);

    headerScorePill.textContent = `${report.score}${dict.scoreUnit} · ${report.grade}`;
    headerScorePill.style.color = report.verdictColor;

    if (document.activeElement !== houseNameInput) {
      houseNameInput.value = checklistStore.houseName;
    }
    checkedProgressText.textContent = dict.checkedProgress(report.checkedCount, report.totalCount);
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
          const titleTxt = isEn() ? n.titleEn : n.title;
          const sevTxt = isEn() ? n.severityEn : n.severity;
          return `
            <div class="checklist-row">
              <div class="checklist-row-label" data-jump-node="${escapeHtml(n.id)}">
                <strong>[${escapeHtml(n.code)}]</strong> ${escapeHtml(titleTxt)}
                <span class="severity-badge" data-sev="${escapeHtml(n.severity)}" style="margin-left:4px;">${escapeHtml(sevTxt)}</span>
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

  // Render Blind-Test Detective Quiz HUD
  function renderQuizHud() {
    const st = quizEngine.getState();
    quizToggleBtn.classList.toggle('is-active', st.active);
    quizHudPanel.classList.toggle('is-open', st.active);
    if (!st.active || !st.quiz) return;

    const solvedTag = st.isCurrentSolved ? (isEn() ? '✓ SOLVED' : '✓已破案') : '';
    quizCaseBadge.textContent = `${st.quiz.caseCode} / 0${st.totalCases} ${solvedTag}`;
    quizScoreStat.textContent = isEn()
      ? `Score ${st.totalScore} · Accuracy ${st.accuracyPercent}%`
      : `总分 ${st.totalScore} · 准确率 ${st.accuracyPercent}%`;
    quizTitle.textContent = isEn() ? st.quiz.titleEn : st.quiz.title;
    quizPrompt.textContent = isEn() ? st.quiz.promptEn : st.quiz.prompt;
    const tags = isEn() ? st.quiz.clueTagsEn : st.quiz.clueTags;
    quizClueTags.innerHTML = tags
      .map((tag) => `<span class="clue-tag"># ${escapeHtml(tag)}</span>`)
      .join('');

    if (st.lastFeedback) {
      quizFeedbackBox.hidden = false;
      quizFeedbackBox.className = `quiz-feedback-box ${st.lastFeedback.correct ? 'is-correct' : 'is-wrong'}`;
      const prefix = st.lastFeedback.correct
        ? isEn()
          ? '🎯 Solved: '
          : '🎯 破案成功：'
        : isEn()
          ? '🔎 Keep Inspecting: '
          : '🔎 继续排查：';
      const msg = isEn() ? st.lastFeedback.messageEn : st.lastFeedback.message;
      const exp = isEn() ? st.lastFeedback.explanationEn : st.lastFeedback.explanation;
      quizFeedbackBox.innerHTML = `
        <strong>${escapeHtml(prefix)}${escapeHtml(msg)}</strong>
        <div style="margin-top:4px;">${escapeHtml(exp)}</div>
      `;
    } else {
      quizFeedbackBox.hidden = true;
    }
  }

  // Contributor Wizard Live Preview Updater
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
  // Event Listeners
  // =========================================================================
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
    showToast(
      isEn()
        ? 'Switched to English UI (?lang=en)'
        : '已切换为简体中文界面 (?lang=zh)'
    );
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
      scene.selectNode(firstHit.id, { fly: true, autoSwitchView: true });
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
    const card = e.target.closest('.node-card');
    if (!card) return;
    stopGuidedTour(true);
    const nodeId = card.dataset.nodeId;
    uiState.selectedNodeId = nodeId;
    if (scene) {
      scene.selectNode(nodeId, { fly: true, autoSwitchView: !quizEngine.active });
    } else {
      renderDirectory();
      renderDossier();
    }
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopGuidedTour(true);
      const m = btn.dataset.viewMode;
      if (scene) scene.setViewMode(m);
    });
  });

  compareBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopGuidedTour(true);
      const c = btn.dataset.compare;
      if (scene) {
        scene.setCompareMode(c);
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
    setRightTab(uiState.rightTab === 'checklist' ? 'dossier' : 'checklist');
  });

  // Checklist Drawer & 2x Retina PNG Poster Export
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
      if (scene) scene.selectNode(nid, { fly: true, autoSwitchView: true });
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
    showToast(
      isEn()
        ? '🖼️ Exported 2x Retina PNG Inspection Scorecard!'
        : '🖼️ 已导出 2x 高清蓝图看房体检海报 (PNG)，可直接分享至小红书/微信！'
    );
  });

  copyReportBtn.addEventListener('click', async () => {
    const report = checklistStore.getReport(uiState.lang);
    try {
      await navigator.clipboard.writeText(report.plainTextReport);
      showToast(
        isEn()
          ? 'Copied plain-text inspection report to clipboard!'
          : '已复制纯文本看房报告，可直接粘贴发给家人或中介议价！'
      );
    } catch {
      showToast(isEn() ? 'Clipboard restricted — use Save .txt' : '复制受限，请点击导出 .txt');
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
    showToast(isEn() ? 'Saved .txt inspection report!' : '已导出 .txt 看房排查报告！');
  });

  resetChecklistBtn.addEventListener('click', () => {
    checklistStore.resetAll();
    showToast(isEn() ? 'Scorecard reset.' : '已重置15分钟看房打勾记录。');
  });

  checklistStore.subscribe(() => {
    renderDirectory();
    renderDossier();
    renderChecklistDrawer();
  });

  // Quiz Controls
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
      showToast(
        isEn()
          ? '🕵️ Detective Quiz: Read the clues and click the culprit pin in 3D!'
          : '🕵️ 验房侦探盲测开启：阅读题干线索，直接在3D房间点击可疑节点！'
      );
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

  // Contributor & Fork Wizard Modal Controls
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
      showToast(
        isEn()
          ? 'Copied valid node JSON! Click Fork & Edit nodes.js to submit PR.'
          : '已复制标准 JSON 节点！可点击右侧按钮 Fork 编辑 nodes.js 提 PR。'
      );
    } catch {
      showToast('Copy failed — select JSON from preview box.');
    }
  });

  // Studio Vellum / Blueprint Dark Theme Toggle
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
