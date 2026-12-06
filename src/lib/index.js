export {
  TAG_NAME,
  HomeXrayLabElement,
  registerHomeXrayLabElement
} from './home-xray-viewer.js';

export { HomeXrayScene } from '../scene/xray-scene.js';
export { buildApartmentModel } from '../scene/apartment-model.js';
export { FlowParticleSystem } from '../scene/flow-particles.js';
export { ChecklistStore } from '../ui/checklist-store.js';
export { DetectiveQuizEngine } from '../ui/quiz-engine.js';

export {
  ZONES,
  CATEGORIES,
  SEVERITY_LEVELS,
  VIEW_MODES,
  INSPECTION_NODES,
  ENRICHED_NODES,
  DETECTOR_QUIZZES,
  getAllNodes,
  getNodeById,
  getNodesByZone,
  getNodesByCategory,
  searchNodesBySymptom,
  computeHouseHealthReport,
  buildFullDatasetPayload
} from '../data/index.js';
