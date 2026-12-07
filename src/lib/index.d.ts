export type ZoneId = 'bathroom' | 'kitchen' | 'living_bedroom';
export type CategoryId =
  | 'drainage_odor'
  | 'kitchen_flue_gas'
  | 'chuanchuan_formaldehyde'
  | 'seepage_structure'
  | 'electrical_acoustic';
export type SeverityLabel = '致命一票否决' | '高危隐患' | '中度烦心' | '低成本可修';
export type ViewMode = 'surface' | 'plumbing' | 'hazard';
export type CompareMode = 'defect' | 'standard';
export type ParticleType = 'odor' | 'smoke' | 'formaldehyde' | 'water' | 'spark';
export type SpotToolType = 'flashlight' | 'water' | 'electrical' | 'acoustic';
export type LangCode = 'zh' | 'en';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface InspectionNode {
  id: string;
  code: string;
  zone: ZoneId;
  zoneLabel: string;
  zoneLabelEn: string;
  category: CategoryId;
  categoryLabel: string;
  categoryLabelEn: string;
  title: string;
  titleEn: string;
  shortTitle: string;
  shortTitleEn: string;
  microTag: string;
  microTagEn: string;
  toolType: SpotToolType;
  actionPills: readonly string[];
  actionPillsEn: readonly string[];
  severity: SeverityLabel;
  severityEn: string;
  severityPenalty: number;
  severityId: 'veto' | 'high' | 'medium' | 'low';
  hotTopic?: string;
  symptoms: string[];
  symptomsEn: string[];
  particleType: ParticleType;
  recommendedView: ViewMode;
  mechanism: string;
  mechanismEn: string;
  standardSpec: string;
  standardSpecEn: string;
  inspect30s: string;
  inspect30sEn: string;
  fixGuide: string;
  fixGuideEn: string;
  estimatedCost: string;
  estimatedCostEn: string;
  hotspot: Vec3;
  flowOrigin: Vec3;
  flowDirection: Vec3;
  barrierPoint: Vec3;
  camera: {
    position: [number, number, number];
    target: [number, number, number];
  };
}

export interface FormaldehydeReading {
  tempC: number;
  mgPerM3: number;
  limit: number;
  ratio: number;
  overLimit: boolean;
  level: 'safe' | 'watch' | 'over' | 'extreme';
}

export interface HouseHealthReport {
  lang: LangCode;
  houseName: string;
  inspectDate: string;
  score: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  verdictTitle: string;
  verdictColor: string;
  verdictAdvice: string;
  negotiationTip: string;
  checkedCount: number;
  totalCount: number;
  counts: {
    defect: number;
    pass: number;
    veto: number;
    high: number;
    medium: number;
    low: number;
  };
  defectNodes: InspectionNode[];
  passedNodes: InspectionNode[];
  plainTextReport: string;
}

export declare const TAG_NAME: 'home-xray-lab';
export declare const REPO_URL: string;
export declare const FORK_EDIT_NODES_URL: string;
export declare const ENRICHED_NODES: readonly InspectionNode[];
export declare function getAllNodes(): readonly InspectionNode[];
export declare function getNodeById(idOrCode: string): InspectionNode | null;
export declare function getNodesByZone(zoneId: ZoneId | 'all'): readonly InspectionNode[];
export declare function getNodesByCategory(categoryId: CategoryId | 'all'): readonly InspectionNode[];
export declare function searchNodesBySymptom(
  query?: string,
  filters?: { zone?: string; category?: string; severity?: string }
): InspectionNode[];
export declare function computeFormaldehydeConcentration(
  tempC?: number,
  compareMode?: CompareMode
): FormaldehydeReading;
export declare function computeHouseHealthReport(
  statusMap?: Record<string, 'defect' | 'pass' | 'unchecked'>,
  meta?: { houseName?: string; inspectDate?: string; lang?: LangCode }
): HouseHealthReport;
export declare function buildContributedNodeDraft(form?: Record<string, string>): {
  nodeObject: Record<string, unknown>;
  jsonSnippet: string;
  forkEditUrl: string;
  issueUrl: string;
};
export declare function renderScorecardPosterDataUrl(
  report: HouseHealthReport,
  opts?: { lang?: LangCode }
): string | null;
export declare function registerHomeXrayLabElement(tagName?: string): typeof HomeXrayLabElement;

export declare class HomeXrayLabElement extends HTMLElement {
  selectNode(idOrCode: string, opts?: { fly?: boolean; autoSwitchView?: boolean }): InspectionNode | null;
  setViewMode(mode: ViewMode): void;
  setCompareMode(mode: CompareMode): void;
  focusZone(zoneId: ZoneId | 'all'): void;
  resetOverview(): void;
}

export declare class HomeXrayScene {
  constructor(container: HTMLElement, options?: Record<string, unknown>);
  selectNode(
    idOrCode: string,
    opts?: { fly?: boolean; silent?: boolean; autoSwitchView?: boolean; spotTool?: boolean }
  ): InspectionNode | null;
  triggerFlushSiphon(): void;
  triggerFlueSmokeSurge(): void;
  setRoomTemperature(tempC: number, opts?: { autoHazardView?: boolean }): FormaldehydeReading;
  triggerSpotInspection(idOrNode?: string | InspectionNode): InspectionNode | null;
  setViewMode(mode: ViewMode): void;
  setCompareMode(mode: CompareMode): void;
  focusZone(zoneId: string): void;
  resetOverview(): void;
  resize(): void;
  dispose(): void;
}
