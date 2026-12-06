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
  category: CategoryId;
  categoryLabel: string;
  title: string;
  titleEn: string;
  severity: SeverityLabel;
  severityPenalty: number;
  severityId: 'veto' | 'high' | 'medium' | 'low';
  hotTopic?: string;
  symptoms: string[];
  particleType: ParticleType;
  recommendedView: ViewMode;
  mechanism: string;
  standardSpec: string;
  inspect30s: string;
  fixGuide: string;
  estimatedCost: string;
  hotspot: Vec3;
  flowOrigin: Vec3;
  flowDirection: Vec3;
  barrierPoint: Vec3;
  camera: {
    position: [number, number, number];
    target: [number, number, number];
  };
}

export interface HouseHealthReport {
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
export declare const ENRICHED_NODES: readonly InspectionNode[];
export declare function getAllNodes(): readonly InspectionNode[];
export declare function getNodeById(idOrCode: string): InspectionNode | null;
export declare function getNodesByZone(zoneId: ZoneId | 'all'): readonly InspectionNode[];
export declare function getNodesByCategory(categoryId: CategoryId | 'all'): readonly InspectionNode[];
export declare function searchNodesBySymptom(
  query?: string,
  filters?: { zone?: string; category?: string; severity?: string }
): InspectionNode[];
export declare function computeHouseHealthReport(
  statusMap?: Record<string, 'defect' | 'pass' | 'unchecked'>,
  meta?: { houseName?: string; inspectDate?: string }
): HouseHealthReport;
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
  selectNode(idOrCode: string, opts?: { fly?: boolean; silent?: boolean; autoSwitchView?: boolean }): InspectionNode | null;
  setViewMode(mode: ViewMode): void;
  setCompareMode(mode: CompareMode): void;
  focusZone(zoneId: string): void;
  resetOverview(): void;
  resize(): void;
  dispose(): void;
}
