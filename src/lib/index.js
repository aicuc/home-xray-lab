export {
  TAG_NAME,
  HomeXrayLabElement,
  registerHomeXrayLabElement
} from './home-xray-viewer.js';

export { HomeXrayScene } from '../scene/xray-scene.js';
export { buildApartmentModel } from '../scene/apartment-model.js';
export { FlowParticleSystem } from '../scene/flow-particles.js';
export { StressEffectsSystem } from '../scene/stress-effects.js';
export { ChecklistStore } from '../ui/checklist-store.js';
export { DetectiveQuizEngine } from '../ui/quiz-engine.js';
export { LabSoundFX } from '../ui/sound-fx.js';
export {
  REPO_URL,
  FORK_EDIT_NODES_URL,
  buildContributedNodeDraft
} from '../ui/contributor-wizard.js';
export {
  GUIDED_TOUR_STOPS,
  renderScorecardPosterDataUrl
} from '../ui/poster-exporter.js';

export {
  ZONES,
  CATEGORIES,
  SEVERITY_LEVELS,
  VIEW_MODES,
  INSPECTION_NODES,
  ENRICHED_NODES,
  DETECTOR_QUIZZES,
  UI_STRINGS,
  SEVERITY_EN,
  NODE_COMPACT_CARDS,
  computeFormaldehydeConcentration,
  getAllNodes,
  getNodeById,
  getNodesByZone,
  getNodesByCategory,
  searchNodesBySymptom,
  computeHouseHealthReport,
  buildFullDatasetPayload
} from '../data/index.js';
