import { NARRATIVE_EVENTS, TOTAL_EVENTS } from "@/data/questions";
import { CAREER_TREES, DIMENSION_ORDER, TREE_MAP } from "@/data/trees";
import type {
  ChoiceLetter,
  DimensionCode,
  DimensionScoreEntry,
  QuizResult,
  TreeRankEntry,
} from "@/types/legit";

export const CURRENT_SCORING_VERSION = "v1.1-journal";

const LETTER_TO_INDEX: Record<ChoiceLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

function normalizeAnswerMap(
  input: Record<number, ChoiceLetter> | string
): Record<number, ChoiceLetter> {
  if (typeof input === "string") {
    const cleaned = input.trim().toUpperCase();
    const map: Record<number, ChoiceLetter> = {};
    for (let i = 0; i < Math.min(cleaned.length, TOTAL_EVENTS); i += 1) {
      const ch = cleaned[i];
      if (ch === "A" || ch === "B" || ch === "C" || ch === "D") {
        map[i] = ch;
      }
    }
    return map;
  }
  return input;
}

export function serializeRawAnswers(
  answers: Record<number, ChoiceLetter>
): string {
  const chars: string[] = [];
  for (let i = 0; i < TOTAL_EVENTS; i += 1) {
    chars.push(answers[i] ?? "A");
  }
  return chars.join("");
}

/**
 * Deterministic 5-step Pohon Karier Hukum scoring engine (FR-6, AD-2):
 * 1. Accumulate pick(d) (+1 per hidden dimension on each chosen option)
 * 2. Compute random-choice baseline E(d) and variance V(d) from active bank
 * 3. Compute standardized z-score z(d) = (pick(d) - E(d)*done) / sqrt(V(d)*done)
 * 4. Clamp to 1..5 via clamp(1, 5, 3 + 0.8 * z(d))
 * 5. Compute Pearson r against all 16 journal-based Career Tree vectors -> round(50 + 50*r)
 */
export function scoreDimensions(
  input: Record<number, ChoiceLetter> | string
): DimensionScoreEntry[] {
  const answerMap = normalizeAnswerMap(input);
  const pick: Record<DimensionCode, number> = {
    ADV: 0,
    ANL: 0,
    DOK: 0,
    KON: 0,
    SOS: 0,
    BIS: 0,
    STR: 0,
    IMP: 0,
    INV: 0,
    GLO: 0,
    TEK: 0,
    ANG: 0,
  };
  const expected: Record<DimensionCode, number> = { ...pick };
  const variance: Record<DimensionCode, number> = { ...pick };

  let answeredCount = 0;

  for (const event of NARRATIVE_EVENTS) {
    for (const dim of DIMENSION_ORDER) {
      const countInEvent = event.options.filter((opt) =>
        opt.dims.includes(dim)
      ).length;
      if (countInEvent > 0) {
        const q = countInEvent / event.options.length;
        expected[dim] += q;
        variance[dim] += q * (1 - q);
      }
    }

    const chosenLetter = answerMap[event.index];
    if (chosenLetter) {
      answeredCount += 1;
      const opt = event.options[LETTER_TO_INDEX[chosenLetter]];
      if (opt) {
        for (const dim of opt.dims) {
          pick[dim] += 1;
        }
      }
    }
  }

  const done = answeredCount > 0 ? answeredCount / TOTAL_EVENTS : 1;

  return DIMENSION_ORDER.map((code) => {
    const v = variance[code];
    const z =
      v > 0
        ? (pick[code] - expected[code] * done) / Math.sqrt(v * done)
        : 0;
    const score = Math.max(1, Math.min(5, 3 + 0.8 * z));
    return { code, score };
  });
}

export function pearsonCorrelation(
  a: readonly number[],
  b: readonly number[]
): number {
  const n = a.length;
  if (n === 0 || n !== b.length) return 0;
  let sumA = 0;
  let sumB = 0;
  for (let i = 0; i < n; i += 1) {
    sumA += a[i];
    sumB += b[i];
  }
  const meanA = sumA / n;
  const meanB = sumB / n;

  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < n; i += 1) {
    const diffA = a[i] - meanA;
    const diffB = b[i] - meanB;
    num += diffA * diffB;
    da += diffA * diffA;
    db += diffB * diffB;
  }

  return da > 0 && db > 0 ? num / Math.sqrt(da * db) : 0;
}

export function rankCareerTrees(
  dimensionScores: readonly DimensionScoreEntry[]
): TreeRankEntry[] {
  const vector = DIMENSION_ORDER.map(
    (code) => dimensionScores.find((entry) => entry.code === code)?.score ?? 3
  );

  return CAREER_TREES.map((tree) => {
    const correlation = pearsonCorrelation(vector, tree.vector);
    return {
      treeId: tree.id,
      parentCluster: tree.parentCluster,
      correlation,
      percentage: Math.round(50 + 50 * correlation),
    };
  }).sort((a, b) => b.correlation - a.correlation);
}

export function calculatePohonKarierResult(
  input: Record<number, ChoiceLetter> | string,
  userId: string
): QuizResult {
  const answerMap = normalizeAnswerMap(input);
  const dimensionScores = scoreDimensions(answerMap);
  const ranking = rankCareerTrees(dimensionScores);
  const primary = ranking[0];
  const sortedDims = [...dimensionScores].sort((a, b) => b.score - a.score);
  const topDimensions: readonly [DimensionCode, DimensionCode, DimensionCode] = [
    sortedDims[0].code,
    sortedDims[1].code,
    sortedDims[2].code,
  ];
  const primaryTree = TREE_MAP[primary.treeId];

  return {
    userId,
    rawAnswers: serializeRawAnswers(answerMap),
    scoringVersion: CURRENT_SCORING_VERSION,
    primaryTreeId: primary.treeId,
    parentClusterId: primaryTree.parentCluster,
    dimensionScores,
    topDimensions,
    ranking,
    completedAt: new Date().toISOString(),
  };
}
