export type Locale = "id" | "en";

export type TrackId =
  | "advokat"
  | "corporate"
  | "notaris"
  | "jaksa_hakim"
  | "akademisi";

export type DimensionCode =
  | "ADV"
  | "ANL"
  | "DOK"
  | "KON"
  | "SOS"
  | "BIS"
  | "STR"
  | "IMP"
  | "INV"
  | "GLO"
  | "TEK"
  | "ANG";

export type TreeId =
  | "jati"
  | "ulin"
  | "trembesi"
  | "bakau"
  | "mahoni"
  | "mangga"
  | "cemara"
  | "pinus"
  | "kenari"
  | "kayu_manis"
  | "kelapa"
  | "ketapang"
  | "gaharu"
  | "flamboyan"
  | "karet"
  | "cendana";

export type ChoiceLetter = "A" | "B" | "C" | "D";
export type SeasonNumber = 1 | 2 | 3;
export type OpportunityCategory = "competition" | "certification" | "event";
export type UserRole = "student" | "admin";

export interface BilingualText {
  id: string;
  en: string;
}

export interface BilingualList {
  id: string[];
  en: string[];
}

export interface CareerTrack {
  id: TrackId;
  code: string;
  name: BilingualText;
  shortTag: BilingualText;
  summary: BilingualText;
  dailyReality: BilingualText;
  keyTraits: BilingualList;
  starterFocus: BilingualList;
}

export interface CareerTreeProfile {
  id: TreeId;
  plateNumber: string;
  scientificName: string;
  treeName: BilingualText;
  profession: BilingualText;
  shortHubLabel: BilingualText;
  oneLineRole: BilingualText;
  parentCluster: TrackId;
  /** Canonical 12-dimension ideal vector: ADV, ANL, DOK, KON, SOS, BIS, STR, IMP, INV, GLO, TEK, ANG (1-5) */
  vector: readonly [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ];
  meaning: BilingualText;
  strengths: BilingualList;
  watchOuts: BilingualList;
  careTips: BilingualList;
  careerPath: BilingualList;
  neighbors: readonly [TreeId, TreeId];
}

export interface NarrativeOption {
  letter: ChoiceLetter;
  text: BilingualText;
  dims: readonly [DimensionCode, DimensionCode];
}

export interface NarrativeEvent {
  index: number; // 0..44
  season: SeasonNumber;
  title: BilingualText;
  narrative: BilingualText;
  options: readonly [
    NarrativeOption,
    NarrativeOption,
    NarrativeOption,
    NarrativeOption,
  ];
}

export interface SeasonBreakScript {
  nextSeason: 2 | 3;
  completedLabel: BilingualText;
  title: BilingualText;
  body: BilingualText;
  cta: BilingualText;
  backLabel: BilingualText;
}

export interface OpportunityListing {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  organizer: string;
  category: OpportunityCategory;
  tracks: TrackId[];
  deadline: string; // YYYY-MM-DD
  sourceType: "instagram" | "website";
  sourceHandle: string;
  registrationUrl: string;
  isArchived: boolean;
  createdAt: string;
}

export interface StudentUser {
  id: string;
  name: string;
  email: string;
  university: string;
  semester: string;
  role: UserRole;
  createdAt: string;
}

export interface DimensionScoreEntry {
  code: DimensionCode;
  score: number; // clamped 1.0 - 5.0
}

export interface TreeRankEntry {
  treeId: TreeId;
  parentCluster: TrackId;
  correlation: number;
  percentage: number;
}

export interface QuizDraft {
  answers: Record<number, ChoiceLetter>;
  position: number;
  updatedAt: string;
}

export interface QuizResult {
  userId: string;
  rawAnswers: string; // 45-char string of A-D
  scoringVersion: string;
  primaryTreeId: TreeId;
  parentClusterId: TrackId;
  dimensionScores: DimensionScoreEntry[];
  topDimensions: readonly [DimensionCode, DimensionCode, DimensionCode];
  ranking: TreeRankEntry[];
  completedAt: string;
}

export type RepoErrorCode =
  | "missing_fields"
  | "weak_password"
  | "email_taken"
  | "invalid_credentials"
  | "unauthorized"
  | "network_error"
  | "validation_error";

export type RepoResult<T> =
  | { ok: true; data: T }
  | { ok: false; code: RepoErrorCode; message?: string };
