export type RelationCategory =
  | 'imperial_blood'
  | 'consort'
  | 'meritorious'
  | 'outer_clan';

export type KeywordCategory = 'governance' | 'military' | 'culture' | 'crisis';

export type SuccessionType = 'normal' | 'collateral' | 'usurpation' | 'bloodline';

export interface PrologueNode {
  id: string;
  order: number;
  year: string;
  yearNum: number; // negative for BCE
  title: string;
  subtitle: string;
  location: string;
  summary: string;
  detail: string;
  turningPoint: string;
  keyFigures: string[];
}

export interface HeroTriadMember {
  id: string;
  name: string;
  courtesyName: string;
  roleTitle: string;
  sealText: string;
  archetype: 'emperor' | 'strategist' | 'administrator' | 'general';
  quote: string;
  coreContribution: string[];
  famousAllusions: string[];
  finalFate: string;
}

export interface EraNameEntry {
  name: string;
  period: string;
  yearsCount: number;
  note?: string;
}

export interface HistoricalEvent {
  id: string;
  year: string;
  yearNum: number;
  title: string;
  category: KeywordCategory;
  isMilestone?: boolean;
  background: string;
  process: string;
  impact: string;
  relatedPersonIds: string[];
}

export interface EmperorKeyword {
  label: string;
  category: KeywordCategory;
}

export interface EmperorProfile {
  id: string;
  order: number;
  title: string; // e.g., 汉高祖, 汉武帝
  name: string; // e.g., 刘邦
  courtesyName?: string; // 字
  templeName: string; // 庙号（明确注明无庙号情况）
  posthumousName: string; // 谥号
  reignDisplay: string; // e.g., 前202年 – 前195年
  startYear: number; // negative BCE, positive CE (no year 0)
  endYear: number;
  reignDurationText: string;
  reignYearsNumeric: number; // for charts
  isTransition: boolean;
  transitionTag?: string; // e.g., 吕后称制, 废帝, 未正式称帝
  hasFormalEraName: boolean;
  eraNameSystemNote: string;
  eraNames: EraNameEntry[];
  fortuneIndex: number; // 0-100
  eraPhase: string;
  oneLiner: string;
  keywords: EmperorKeyword[];
  majorEvents: HistoricalEvent[];
  evaluation: string;
  historicalPosition: string;
  keyFigureIds: string[]; // for single-emperor network view
}

export interface FortuneCurvePoint {
  year: number; // negative BCE, positive CE
  yearLabel: string;
  index: number; // 0-100
  emperorId: string;
  phaseTitle: string;
  milestoneLabel?: string;
  description: string;
}

export interface PersonNode {
  id: string;
  name: string;
  courtesyName?: string;
  role: string;
  lifespan: string;
  primaryCategory: RelationCategory;
  isEmperor?: boolean;
  emperorId?: string;
  eraTags: string[]; // emperor ids where active
  importance: number; // 1-10 for node radius
  bio: string;
  ending: string;
  allusions: string[];
  quote?: string;
}

export interface PersonRelation {
  id: string;
  source: string;
  target: string;
  category: RelationCategory;
  label: string;
  description: string;
  emperorIds: string[]; // relevant emperor contexts, or global
}

export interface SuccessionNode {
  id: string;
  name: string;
  title: string;
  reignLabel?: string;
  emperorId?: string; // links to EmperorProfile if ruler
  generation: number; // 0 = 刘太公, 1 = 刘邦, ...
  columnHint: number; // horizontal layout hint (0..1)
  nodeKind: 'ancestor' | 'emperor' | 'transition' | 'prince_bridge' | 'regent_usurper';
  note: string;
  badge?: string;
}

export interface SuccessionEdge {
  id: string;
  source: string;
  target: string;
  type: SuccessionType;
  label: string;
  detail: string;
}
