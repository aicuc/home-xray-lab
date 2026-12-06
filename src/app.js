import {
  CATEGORIES,
  ENRICHED_NODES,
  getNodeById,
  searchNodesBySymptom
} from './data/index.js';
import { HomeXrayScene } from './scene/xray-scene.js';
import { ChecklistStore } from './ui/checklist-store.js';
import { DetectiveQuizEngine } from './ui/quiz-engine.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initStudioApp() {
  // Core stores & controllers
  const checklistStore = new ChecklistStore();
  const quizEngine = new DetectiveQuizEngine();

  // Filter & UI state
  const uiState = {
    query: '',
    zone: 'all',
    category: 'all',
    severity: 'all',
    rightTab: 'dossier', // 'dossier' | 'checklist'
    selectedNodeId: 'basin-straight-pipe',
    studioTheme: 'vellum'
  };

  // DOM References
  const viewportContainer = document.getElementById('viewportContainer');
  const stagePane = document.getElementById('stagePane');
  const pinTooltip = document.getElementById('pinTooltip');
  const stageStatusCaption = document.getElementById('stageStatusCaption');

  const symptomSearchInput = document.getElementById('symptomSearchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const symptomChips = document.getElementById('symptomChips');
  const zoneTabs = document.getElementById('zoneTabs');
  const categorySelect = document.getElementById('categorySelect');
  const severitySelect = document.getElementById('severitySelect');
  const nodeCountLabel = document.getElementById('nodeCountLabel');
  const nodeDirectoryList = document.getElementById('nodeDirectoryList');

  const modeBtns = document.querySelectorAll('.mode-btn[data-view-mode]');
  const compareBtns = document.querySelectorAll('.compare-opt[data-compare]');
  const camChips = document.querySelectorAll('.cam-chip[data-cam-zone]');

  const tabDossierBtn = document.getElementById('tabDossierBtn');
  const tabChecklistBtn = document.getElementById('tabChecklistBtn');
  const checklistHeaderBtn = document.getElementById('checklistHeaderBtn');
  const headerScorePill = document.getElementById('headerScorePill');
  const dossierBody = document.getElementById('dossierBody');
  const checklistDrawer = document.getElementById('checklistDrawer');

  const houseNameInput = document.getElementById('houseNameInput');
  const checkedProgressText = document.getElementById('checkedProgressText');
  const scoreNumberDisplay = document.getElementById('scoreNumberDisplay');
  const gradeStampDisplay = document.getElementById('gradeStampDisplay');
  const verdictTitleDisplay = document.getElementById('verdictTitleDisplay');
  const verdictAdviceDisplay = document.getElementById('verdictAdviceDisplay');
  const negotiationTipDisplay = document.getElementById('negotiationTipDisplay');
  const checklistGroupsContainer = document.getElementById('checklistGroupsContainer');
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

  const studioThemeBtn = document.getElementById('studioThemeBtn');
  const toastBanner = document.getElementById('toastBanner');

  let toastTimer = null;
  function showToast(msg) {
    toastBanner.textContent = msg;
    toastBanner.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBanner.classList.remove('is-shown'), 2400);
  }

  // Populate Category Select
  for (const cat of CATEGORIES) {
    const count = ENRICHED_NODES.filter((n) => n.category === cat.id).length;
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = `${cat.icon} ${cat.label} (${count})`;
    categorySelect.appendChild(opt);
  }

  // Instantiate Three.js 3D Apartment Cutaway Scene
  let scene = null;
  try {
    scene = new HomeXrayScene(viewportContainer, {
      initialViewMode: 'plumbing',
      initialCompareMode: 'defect',
      initialNodeId: uiState.selectedNodeId,
      onNodeSelect: (node) => {
        if (!node) return;
        uiState.selectedNodeId = node.id;

        if (quizEngine.active) {
          quizEngine.submitNodeGuess(node.id);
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
        pinTooltip.innerHTML = `<strong>[${escapeHtml(node.code)}]</strong> ${escapeHtml(node.title)} · <em>${escapeHtml(node.severity)}</em>`;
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
  } catch (err) {
    viewportContainer.innerHTML = `<div style="padding:24px;color:#e7f5ff;">WebGL 3D 初始化受限：${escapeHtml(err.message)}。左侧排查检索与右侧15分钟看房清单仍可正常使用。</div>`;
  }

  function updateStageCaption(node) {
    if (!node) return;
    const isStd = scene && scene.compareMode === 'standard';
    stageStatusCaption.textContent = isStd
      ? `✓ 标准合格构造对照：${node.code} ${node.title}（50mm水封/止逆/防水阻断流场已激活）`
      : `⚠ 偷工减料缺陷实况：${node.code} ${node.title}（${node.zoneLabel} · 点击底部按钮可切换合格构造对比）`;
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

  // Render Left Directory List
  function renderDirectory() {
    const matches = searchNodesBySymptom(uiState.query, {
      zone: uiState.zone,
      category: uiState.category,
      severity: uiState.severity
    });

    nodeCountLabel.textContent = `${matches.length} / ${ENRICHED_NODES.length} 节点`;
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
          <div class="block-label">未匹配到对应隐患节点</div>
          <p>请尝试简短症状词，如「反味」「油烟」「甲醛」「漏水」「马桶」「插座」，或重置上方筛选条件。</p>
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
            ? `<span class="check-mark-pill is-defect">⚠ 隐患</span>`
            : status === 'pass'
              ? `<span class="check-mark-pill is-pass">✓ 合格</span>`
              : '';

        return `
          <button
            type="button"
            class="node-card ${isSel ? 'is-selected' : ''}"
            data-node-id="${escapeHtml(n.id)}"
            data-severity="${escapeHtml(n.severityId)}"
            role="listitem"
          >
            <div class="node-card-top">
              <span class="node-code">${escapeHtml(n.code)} · ${escapeHtml(n.zoneLabel)}</span>
              <span class="severity-badge" data-sev="${escapeHtml(n.severity)}">${escapeHtml(n.severity)}</span>
            </div>
            <div class="node-card-title">${escapeHtml(n.title)}</div>
            <div class="node-card-meta">
              <span>${escapeHtml(n.categoryLabel)}</span>
              ${statusPill}
            </div>
          </button>
        `;
      })
      .join('');
  }

  // Render Right Node Dossier
  function renderDossier() {
    const node = getNodeById(uiState.selectedNodeId) || ENRICHED_NODES[0];
    const checkStatus = checklistStore.getNodeStatus(node.id);
    const isStandardMode = scene && scene.compareMode === 'standard';

    dossierBody.innerHTML = `
      <div class="dossier-header-card">
        <div class="dossier-top-meta">
          <span class="dossier-code-zone">[${escapeHtml(node.code)}] ${escapeHtml(node.zoneLabel)} · ${escapeHtml(node.categoryLabel)}</span>
          <span class="severity-badge" data-sev="${escapeHtml(node.severity)}">${escapeHtml(node.severity)}</span>
        </div>
        <h2 class="dossier-title">${escapeHtml(node.title)}</h2>
        <div class="dossier-title-en">${escapeHtml(node.titleEn)}</div>
        ${node.hotTopic ? `<div class="hot-topic-tag">热议痛点 ${escapeHtml(node.hotTopic)}</div>` : ''}

        <div class="quick-mark-row">
          <button
            type="button"
            class="mark-btn mark-defect ${checkStatus === 'defect' ? 'is-active' : ''}"
            data-dossier-mark="defect"
          >
            ${checkStatus === 'defect' ? '⚠ 已记入看房隐患' : '⚠ 记为现场发现隐患'}
          </button>
          <button
            type="button"
            class="mark-btn mark-pass ${checkStatus === 'pass' ? 'is-active' : ''}"
            data-dossier-mark="pass"
          >
            ${checkStatus === 'pass' ? '✓ 已核验合格' : '✓ 记为现场核验合格'}
          </button>
        </div>
      </div>

      <div class="dossier-block is-highlight">
        <div class="block-label">
          <span>01 · 30秒免拆墙看房实测法（现场必查）</span>
          <span>⏱ 30s TEST</span>
        </div>
        <p>${escapeHtml(node.inspect30s)}</p>
      </div>

      <div class="dossier-block">
        <div class="block-label">
          <span>02 · 隐蔽工程物理机理（为什么会臭/漏/毒）</span>
          <span>PHYSICS</span>
        </div>
        <p>${escapeHtml(node.mechanism)}</p>
      </div>

      <div class="dossier-block is-standard">
        <div class="block-label">
          <span>03 · 国标合格构造对照</span>
          <button type="button" class="inline-link-btn" id="dossierToggleCompareBtn">
            ${isStandardMode ? '切回缺陷流场 ⚠' : '在3D沙盘演示阻断 ✓'}
          </button>
        </div>
        <p>${escapeHtml(node.standardSpec)}</p>
      </div>

      <div class="dossier-block is-fix">
        <div class="block-label">
          <span>04 · DIY自救处方与签约议价指南</span>
          <span>REMEDY &amp; COST</span>
        </div>
        <p>${escapeHtml(node.fixGuide)}</p>
        <div class="cost-banner">预估成本与决策：${escapeHtml(node.estimatedCost)}</div>
      </div>
    `;

    dossierBody.querySelectorAll('[data-dossier-mark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mark = btn.getAttribute('data-dossier-mark');
        checklistStore.setNodeStatus(node.id, mark);
        showToast(
          checklistStore.getNodeStatus(node.id) === 'unchecked'
            ? `已取消「${node.code}」看房标记`
            : `已更新看房打勾清单：${node.code} ${node.title}`
        );
      });
    });

    const toggleCompareBtn = document.getElementById('dossierToggleCompareBtn');
    if (toggleCompareBtn && scene) {
      toggleCompareBtn.addEventListener('click', () => {
        scene.setCompareMode(scene.compareMode === 'standard' ? 'defect' : 'standard');
        renderDossier();
      });
    }
  }

  // Render 15-Minute Viewing Scorecard & Checklist Drawer
  function renderChecklistDrawer() {
    const report = checklistStore.getReport();

    headerScorePill.textContent = `${report.score}分 · ${report.grade}`;
    headerScorePill.style.color = report.verdictColor;

    if (document.activeElement !== houseNameInput) {
      houseNameInput.value = checklistStore.houseName;
    }
    checkedProgressText.textContent = `已核验 ${report.checkedCount} / ${report.totalCount}`;
    scoreNumberDisplay.textContent = String(report.score);
    scoreNumberDisplay.style.color = report.verdictColor;
    gradeStampDisplay.textContent = `GRADE ${report.grade}`;
    gradeStampDisplay.style.color = report.verdictColor;
    verdictTitleDisplay.textContent = report.verdictTitle;
    verdictTitleDisplay.style.color = report.verdictColor;
    verdictAdviceDisplay.textContent = report.verdictAdvice;
    negotiationTipDisplay.textContent = `💡 议价/签约建议：${report.negotiationTip}`;

    checklistGroupsContainer.innerHTML = CATEGORIES.map((cat) => {
      const catNodes = ENRICHED_NODES.filter((n) => n.category === cat.id);
      const rowsHtml = catNodes
        .map((n) => {
          const st = checklistStore.getNodeStatus(n.id);
          return `
            <div class="checklist-row">
              <div class="checklist-row-label" data-jump-node="${escapeHtml(n.id)}" title="点击在3D沙盘定位该节点">
                <strong>[${escapeHtml(n.code)}]</strong> ${escapeHtml(n.title)}
                <span class="severity-badge" data-sev="${escapeHtml(n.severity)}" style="margin-left:4px;">${escapeHtml(n.severity)}</span>
              </div>
              <div class="checklist-mini-btns">
                <button
                  type="button"
                  class="mini-check-btn ${st === 'defect' ? 'is-defect' : ''}"
                  data-check-node="${escapeHtml(n.id)}"
                  data-check-val="defect"
                >隐患</button>
                <button
                  type="button"
                  class="mini-check-btn ${st === 'pass' ? 'is-pass' : ''}"
                  data-check-node="${escapeHtml(n.id)}"
                  data-check-val="pass"
                >合格</button>
              </div>
            </div>
          `;
        })
        .join('');

      return `
        <div class="checklist-group">
          <div class="checklist-group-title">${escapeHtml(cat.icon)} ${escapeHtml(cat.label)} (${catNodes.length})</div>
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

    quizCaseBadge.textContent = `${st.quiz.caseCode} / 0${st.totalCases} ${st.isCurrentSolved ? '✓已破案' : ''}`;
    quizScoreStat.textContent = `总分 ${st.totalScore} · 准确率 ${st.accuracyPercent}%`;
    quizTitle.textContent = st.quiz.title;
    quizPrompt.textContent = st.quiz.prompt;
    quizClueTags.innerHTML = st.quiz.clueTags
      .map((t) => `<span class="clue-tag"># ${escapeHtml(t)}</span>`)
      .join('');

    if (st.lastFeedback) {
      quizFeedbackBox.hidden = false;
      quizFeedbackBox.className = `quiz-feedback-box ${st.lastFeedback.correct ? 'is-correct' : 'is-wrong'}`;
      quizFeedbackBox.innerHTML = `
        <strong>${st.lastFeedback.correct ? '🎯 破案成功：' : '🔎 继续排查：'}${escapeHtml(st.lastFeedback.message)}</strong>
        <div style="margin-top:4px;">${escapeHtml(st.lastFeedback.explanation)}</div>
      `;
    } else {
      quizFeedbackBox.hidden = true;
    }
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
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
    uiState.zone = tab.dataset.zone || 'all';
    zoneTabs.querySelectorAll('.zone-tab').forEach((t) => {
      t.classList.toggle('is-active', t.dataset.zone === uiState.zone);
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
      const m = btn.dataset.viewMode;
      if (scene) scene.setViewMode(m);
    });
  });

  compareBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = btn.dataset.compare;
      if (scene) {
        scene.setCompareMode(c);
        renderDossier();
      }
    });
  });

  camChips.forEach((chip) => {
    chip.addEventListener('click', () => {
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

  // Checklist Drawer delegation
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
      const nid = jumpEl.getAttribute('data-jump-node');
      uiState.selectedNodeId = nid;
      if (scene) scene.selectNode(nid, { fly: true, autoSwitchView: true });
      renderDirectory();
      renderDossier();
    }
  });

  copyReportBtn.addEventListener('click', async () => {
    const report = checklistStore.getReport();
    try {
      await navigator.clipboard.writeText(report.plainTextReport);
      showToast('已复制纯文本看房报告，可直接粘贴发给家人或中介议价！');
    } catch {
      showToast('复制受限，请点击「导出 .txt 报告」下载保存。');
    }
  });

  downloadReportBtn.addEventListener('click', () => {
    const report = checklistStore.getReport();
    const blob = new Blob([report.plainTextReport], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `透壁看房排查报告-${report.inspectDate}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('已导出 .txt 看房排查报告！');
  });

  resetChecklistBtn.addEventListener('click', () => {
    checklistStore.resetAll();
    showToast('已重置15分钟看房打勾记录。');
  });

  checklistStore.subscribe(() => {
    renderDirectory();
    renderDossier();
    renderChecklistDrawer();
  });

  // Quiz Controls
  quizToggleBtn.addEventListener('click', () => {
    if (quizEngine.active) {
      quizEngine.stop();
    } else {
      quizEngine.start();
      if (scene) {
        scene.setCompareMode('defect');
        scene.resetOverview();
      }
      showToast('🕵️ 验房侦探盲测开启：阅读题干线索，直接在3D房间点击可疑节点！');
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
      showToast(`已切换至「${q.recommendedView === 'hazard' ? '串串房隐患热力' : '穿墙管线透视'}」并聚焦目标区域！`);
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

  // Studio Vellum / Blueprint Dark Theme Toggle
  studioThemeBtn.addEventListener('click', () => {
    uiState.studioTheme = uiState.studioTheme === 'vellum' ? 'blueprint' : 'vellum';
    document.documentElement.setAttribute('data-studio-theme', uiState.studioTheme);
    studioThemeBtn.textContent = uiState.studioTheme === 'vellum' ? '蓝图夜览' : '硫酸纸日间';
  });

  // Initial render pass
  renderDirectory();
  renderDossier();
  renderChecklistDrawer();
  updateStageCaption(getNodeById(uiState.selectedNodeId));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initStudioApp);
} else {
  initStudioApp();
}
