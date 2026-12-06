import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ZONES,
  CATEGORIES,
  SEVERITY_LEVELS,
  ENRICHED_NODES,
  DETECTOR_QUIZZES,
  getAllNodes,
  getNodeById,
  getNodesByZone,
  getNodesByCategory,
  searchNodesBySymptom,
  computeHouseHealthReport,
  ChecklistStore,
  DetectiveQuizEngine,
  buildApartmentModel,
  FlowParticleSystem,
  TAG_NAME
} from '../src/lib/index.js';

test('Dataset provides 38+ residential hidden-engineering nodes across all 5 categories and 3 zones', () => {
  const nodes = getAllNodes();
  assert.ok(nodes.length >= 36, `Expected >= 36 nodes, got ${nodes.length}`);
  assert.equal(nodes.length, 38);
  assert.equal(ZONES.length, 3);
  assert.equal(CATEGORIES.length, 5);

  for (const cat of CATEGORIES) {
    const catNodes = getNodesByCategory(cat.id);
    assert.ok(catNodes.length >= 5, `Category ${cat.id} should have >= 5 nodes`);
  }

  for (const zone of ZONES) {
    const zoneNodes = getNodesByZone(zone.id);
    assert.ok(zoneNodes.length >= 6, `Zone ${zone.id} should have >= 6 nodes`);
  }

  // Lookup by id and blueprint code
  const d01 = getNodeById('basin-straight-pipe');
  assert.ok(d01);
  assert.equal(getNodeById('d-01')?.id, 'basin-straight-pipe');
  assert.ok(Object.keys(SEVERITY_LEVELS).includes(d01.severity));
});

test('Reverse symptom search accurately locates hazards for renter pain-point keywords', () => {
  const odorHits = searchNodesBySymptom('反味');
  assert.ok(odorHits.length >= 6);
  assert.ok(odorHits.some((n) => n.id === 'basin-straight-pipe'));

  const smokeHits = searchNodesBySymptom('油烟');
  assert.ok(smokeHits.some((n) => n.id === 'flue-valve-missing'));

  const formaldehydeHits = searchNodesBySymptom('甲醛');
  assert.ok(formaldehydeHits.some((n) => n.id === 'wardrobe-raw-mdf'));
  assert.ok(formaldehydeHits.some((n) => n.id === 'coir-mattress-glue'));

  const leakHits = searchNodesBySymptom('漏水');
  assert.ok(leakHits.some((n) => n.id === 'bath-waterproof-low'));

  const washerHits = searchNodesBySymptom('洗衣机');
  assert.ok(washerHits.some((n) => n.id === 'washer-drain-overflow'));

  const toiletHits = searchNodesBySymptom('马桶');
  assert.ok(toiletHits.some((n) => n.id === 'toilet-flange-leak'));

  const outletHits = searchNodesBySymptom('插座');
  assert.ok(outletHits.some((n) => n.id === 'outlet-missing-ground'));

  // Combined zone + severity filter
  const vetoBedroom = searchNodesBySymptom('', {
    zone: 'living_bedroom',
    severity: '致命一票否决'
  });
  assert.ok(vetoBedroom.length >= 4);
  assert.ok(vetoBedroom.every((n) => n.zone === 'living_bedroom' && n.severity === '致命一票否决'));
});

test('ChecklistStore & computeHouseHealthReport score house health and generate plain-text report', () => {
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
  store.setHouseName('阳光公寓 802');
  assert.equal(store.getReport().score, 100);
  assert.equal(store.getReport().grade, 'A');

  // Mark two low-cost DIY fixes -> Grade B
  store.setNodeStatus('basin-straight-pipe', 'defect');
  store.setNodeStatus('shower-drain-dry', 'defect');
  store.setNodeStatus('breaker-no-rcd', 'pass');
  let report = store.getReport();
  assert.equal(report.score, 92);
  assert.equal(report.grade, 'B');
  assert.equal(report.counts.defect, 2);
  assert.equal(report.counts.pass, 1);

  // Mark a walk-away veto ("串串房裸露密度板衣柜") -> Grade F & score <= 45
  store.setNodeStatus('wardrobe-raw-mdf', 'defect');
  report = store.getReport();
  assert.equal(report.grade, 'F');
  assert.ok(report.score <= 45);
  assert.ok(report.plainTextReport.includes('阳光公寓 802'));
  assert.ok(report.plainTextReport.includes('网红通顶贴皮裸露密度板衣柜'));

  // Reload from persisted storage
  const restored = new ChecklistStore(memStorage);
  assert.equal(restored.houseName, '阳光公寓 802');
  assert.equal(restored.getNodeStatus('wardrobe-raw-mdf'), 'defect');
});

test('DetectiveQuizEngine evaluates blind-test guesses and tracks accuracy', () => {
  const engine = new DetectiveQuizEngine();
  assert.ok(DETECTOR_QUIZZES.length >= 8);

  const initState = engine.start();
  assert.equal(initState.active, true);
  assert.equal(initState.currentIndex, 0);

  // Wrong guess first
  const wrongRes = engine.submitNodeGuess('shear-wall-rebar-cut');
  assert.equal(wrongRes.correct, false);

  // Correct guess on 2nd attempt -> 75 pts
  const rightRes = engine.submitNodeGuess(initState.quiz.primaryTargetId);
  assert.equal(rightRes.correct, true);
  assert.equal(rightRes.pointsEarned, 75);
  assert.equal(engine.getAccuracyPercent(), 50);

  const nextState = engine.nextCase();
  assert.equal(nextState.currentIndex, 1);
});

test('Three.js procedural apartment model, particle stream barrier, and Web Component tag export cleanly', () => {
  assert.equal(TAG_NAME, 'home-xray-lab');

  const apt = buildApartmentModel();
  assert.equal(apt.getViewMode(), 'plumbing');
  assert.equal(apt.getCompareMode(), 'defect');

  apt.setViewMode('surface');
  assert.equal(apt.getViewMode(), 'surface');
  apt.setViewMode('hazard');
  assert.equal(apt.getViewMode(), 'hazard');
  apt.setCompareMode('standard');
  assert.equal(apt.getCompareMode(), 'standard');

  const particles = new FlowParticleSystem();
  const sampleNode = ENRICHED_NODES[0];
  particles.setTargetNode(sampleNode);
  particles.setCompareMode('defect');
  particles.update(0.16);
  assert.equal(particles.barrierRing.visible, false);

  particles.setCompareMode('standard');
  particles.update(0.16);
  assert.equal(particles.barrierRing.visible, true);

  particles.dispose();
  apt.dispose();
});
