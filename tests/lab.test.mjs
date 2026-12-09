import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ZONES,
  CATEGORIES,
  SEVERITY_LEVELS,
  ENRICHED_NODES,
  DETECTOR_QUIZZES,
  UI_STRINGS,
  GUIDED_TOUR_STOPS,
  REPO_URL,
  FORK_EDIT_NODES_URL,
  getAllNodes,
  getNodeById,
  getNodesByZone,
  getNodesByCategory,
  searchNodesBySymptom,
  computeHouseHealthReport,
  buildContributedNodeDraft,
  computeFormaldehydeConcentration,
  ChecklistStore,
  DetectiveQuizEngine,
  LabSoundFX,
  StressEffectsSystem,
  buildApartmentModel,
  FlowParticleSystem,
  TAG_NAME
} from '../src/lib/index.js';

test('Dataset provides 40 bilingual residential hidden-engineering nodes across all 5 categories and 3 zones', () => {
  const nodes = getAllNodes();
  assert.equal(nodes.length, 40);
  assert.equal(ZONES.length, 3);
  assert.equal(CATEGORIES.length, 5);

  for (const cat of CATEGORIES) {
    assert.ok(getNodesByCategory(cat.id).length >= 5);
  }
  for (const zone of ZONES) {
    assert.ok(getNodesByZone(zone.id).length >= 6);
  }

  const d01 = getNodeById('basin-straight-pipe');
  assert.ok(d01);
  assert.equal(getNodeById('d-01')?.id, 'basin-straight-pipe');
  assert.ok(Object.keys(SEVERITY_LEVELS).includes(d01.severity));
  assert.ok(d01.inspect30sEn.length > 20);
  assert.ok(d01.mechanismEn.length > 20);
});

test('Bilingual (ZH + EN) reverse symptom search locates hazards for both Chinese and English queries', () => {
  // Chinese queries
  assert.ok(searchNodesBySymptom('反味').some((n) => n.id === 'basin-straight-pipe'));
  assert.ok(searchNodesBySymptom('油烟').some((n) => n.id === 'flue-valve-missing'));
  assert.ok(searchNodesBySymptom('甲醛').some((n) => n.id === 'wardrobe-raw-mdf'));
  assert.ok(searchNodesBySymptom('漏水').some((n) => n.id === 'bath-waterproof-low'));
  assert.ok(searchNodesBySymptom('洗衣机').some((n) => n.id === 'washer-drain-overflow'));
  assert.ok(searchNodesBySymptom('马桶').some((n) => n.id === 'toilet-flange-leak'));
  assert.ok(searchNodesBySymptom('插座').some((n) => n.id === 'outlet-missing-ground'));

  // English queries
  assert.ok(searchNodesBySymptom('odor').some((n) => n.id === 'basin-straight-pipe'));
  assert.ok(searchNodesBySymptom('smoke').some((n) => n.id === 'flue-valve-missing'));
  assert.ok(searchNodesBySymptom('formaldehyde').some((n) => n.id === 'wardrobe-raw-mdf'));
  assert.ok(searchNodesBySymptom('seepage').some((n) => n.id === 'bath-waterproof-low'));
  assert.ok(searchNodesBySymptom('rebar').some((n) => n.id === 'shear-wall-rebar-cut'));

  // UI Dictionary key parity
  assert.deepEqual(Object.keys(UI_STRINGS.zh).sort(), Object.keys(UI_STRINGS.en).sort());
});

test('ChecklistStore & computeHouseHealthReport generate accurate ZH and EN reports', () => {
  const memStorage = {
    data: new Map(),
    getItem(k) {
      return this.data.get(k) ?? null;
    },
    setItem(k, v) {
      this.data.set(k, v);
    }
  };

  const store = new ChecklistStore(memStorage);
  store.setHouseName('Oak St Apt 902');
  assert.equal(store.getReport('en').score, 100);
  assert.equal(store.getReport('en').grade, 'A');

  store.setNodeStatus('basin-straight-pipe', 'defect');
  store.setNodeStatus('shower-drain-dry', 'defect');
  store.setNodeStatus('breaker-no-rcd', 'pass');
  let reportZh = store.getReport('zh');
  assert.equal(reportZh.score, 92);
  assert.equal(reportZh.grade, 'B');

  store.setNodeStatus('wardrobe-raw-mdf', 'defect');
  const reportEn = store.getReport('en');
  assert.equal(reportEn.grade, 'F');
  assert.ok(reportEn.score <= 45);
  assert.ok(reportEn.plainTextReport.includes('Oak St Apt 902'));
  assert.ok(reportEn.plainTextReport.includes('Walk-Away Veto'));
});

test('DetectiveQuizEngine evaluates blind-test guesses in both ZH and EN', () => {
  const engine = new DetectiveQuizEngine();
  assert.ok(DETECTOR_QUIZZES.length >= 8);

  const initState = engine.start();
  const wrongRes = engine.submitNodeGuess('shear-wall-rebar-cut', 'en');
  assert.equal(wrongRes.correct, false);
  assert.ok(wrongRes.message.includes('not the primary culprit'));

  const rightRes = engine.submitNodeGuess(initState.quiz.primaryTargetId, 'en');
  assert.equal(rightRes.correct, true);
  assert.equal(rightRes.pointsEarned, 75);
  assert.equal(engine.getAccuracyPercent(), 50);
});

test('Zero-Code Contributor Wizard & Guided X-Ray Tour stops generate valid payloads', () => {
  const draft = buildContributedNodeDraft({
    zone: 'kitchen',
    category: 'kitchen_flue_gas',
    severity: '中度烦心',
    title: '洗碗机排水管未做高弯防倒灌',
    titleEn: 'Dishwasher Drain Hose Missing High Loop',
    symptoms: '洗碗机臭味, 水槽脏水倒流, dishwasher odor',
    inspect30s: '打开厨下柜看洗碗机灰色排水管是否悬挂高于水槽底面至少30cm。'
  });

  assert.equal(draft.nodeObject.zone, 'kitchen');
  assert.equal(draft.nodeObject.code, 'K-08');
  assert.equal(draft.forkEditUrl, FORK_EDIT_NODES_URL);
  assert.ok(draft.issueUrl.startsWith(`${REPO_URL}/issues/new?`));
  assert.ok(JSON.parse(draft.jsonSnippet).titleEn.includes('Dishwasher'));

  assert.ok(GUIDED_TOUR_STOPS.length >= 6);
  for (const stop of GUIDED_TOUR_STOPS) {
    assert.ok(getNodeById(stop.nodeId), `Invalid tour stop nodeId: ${stop.nodeId}`);
    assert.ok(['surface', 'plumbing', 'hazard'].includes(stop.viewMode));
  }
});

test('Three.js procedural apartment model, particle stream barrier, stress simulators, and Web Component tag export cleanly', () => {
  assert.equal(TAG_NAME, 'home-xray-lab');

  // Verify compact action pills & short titles on all 40 nodes
  for (const n of ENRICHED_NODES) {
    assert.equal(n.actionPills.length, 3, `Node ${n.id} should have 3 compact Chinese action pills`);
    assert.equal(n.actionPillsEn.length, 3, `Node ${n.id} should have 3 compact English action pills`);
    assert.ok(n.shortTitle.length <= 16, `Node ${n.id} shortTitle should stay concise`);
  }

  // Verify Arrhenius formaldehyde thermal physics curve (16°C -> 38°C)
  const coolDefect = computeFormaldehydeConcentration(18, 'defect');
  const hotDefect = computeFormaldehydeConcentration(35, 'defect');
  const hotStandard = computeFormaldehydeConcentration(35, 'standard');
  assert.equal(coolDefect.overLimit, false);
  assert.equal(hotDefect.overLimit, true);
  assert.ok(hotDefect.mgPerM3 > 0.3 && hotDefect.ratio >= 4.0);
  assert.equal(hotStandard.overLimit, false);

  const apt = buildApartmentModel();
  apt.setViewMode('hazard');
  assert.equal(apt.getViewMode(), 'hazard');
  apt.setCompareMode('standard');
  assert.equal(apt.getCompareMode(), 'standard');

  const particles = new FlowParticleSystem();
  particles.setTargetNode(ENRICHED_NODES[0]);
  particles.setCompareMode('standard');
  particles.update(0.16);
  assert.equal(particles.barrierRing.visible, true);

  // Verify 3D StressEffectsSystem triggers & updates cleanly
  const stress = new StressEffectsSystem();
  stress.triggerFlushSiphon();
  stress.triggerFlueSmokeSurge();
  stress.setRoomTemperature(34);
  stress.triggerSpotTool(ENRICHED_NODES[0]);
  stress.update(0.2);
  assert.equal(stress.hchoPoints.visible, true);
  stress.setCompareMode('standard');
  stress.update(0.2);
  assert.equal(stress.hchoPoints.visible, false);

  const sfx = new LabSoundFX();
  assert.equal(sfx.toggleMute(), true);

  stress.dispose();
  particles.dispose();
  apt.dispose();
});
