export type ScoreDimensions = {
  constraint_fit: number;
  convenience: number;
  budget_fit: number;
};

export type ScoreCandidate<TPayload = unknown> = ScoreDimensions & {
  id: string;
  payload?: TPayload;
};

export type ScoredCandidate<TPayload = unknown> = ScoreCandidate<TPayload> & {
  total_score: number;
  score_breakdown: {
    constraint: number;
    convenience: number;
    budget: number;
    total: number;
  };
};

const WEIGHTS = {
  constraint: 100,
  convenience: 10,
  budget: 1,
} as const;

function clamp01(value: number): number {
  if (Number.isNaN(value)) {
    return 0;
  }
  if (value < 0) {
    return 0;
  }
  if (value > 1) {
    return 1;
  }
  return value;
}

function scoreCandidate<TPayload>(
  candidate: ScoreCandidate<TPayload>,
): ScoredCandidate<TPayload> {
  const constraint = clamp01(candidate.constraint_fit);
  const convenience = clamp01(candidate.convenience);
  const budget = clamp01(candidate.budget_fit);

  const constraintScore = constraint * WEIGHTS.constraint;
  const convenienceScore = convenience * WEIGHTS.convenience;
  const budgetScore = budget * WEIGHTS.budget;
  const totalScore = constraintScore + convenienceScore + budgetScore;

  return {
    ...candidate,
    constraint_fit: constraint,
    convenience,
    budget_fit: budget,
    total_score: totalScore,
    score_breakdown: {
      constraint: constraintScore,
      convenience: convenienceScore,
      budget: budgetScore,
      total: totalScore,
    },
  };
}

function compareScoredCandidates<TPayload>(
  left: ScoredCandidate<TPayload>,
  right: ScoredCandidate<TPayload>,
): number {
  if (right.total_score !== left.total_score) {
    return right.total_score - left.total_score;
  }

  if (right.constraint_fit !== left.constraint_fit) {
    return right.constraint_fit - left.constraint_fit;
  }

  if (right.convenience !== left.convenience) {
    return right.convenience - left.convenience;
  }

  if (right.budget_fit !== left.budget_fit) {
    return right.budget_fit - left.budget_fit;
  }

  return left.id.localeCompare(right.id);
}

export function scoreOneBest<TPayload>(candidates: ScoreCandidate<TPayload>[]): {
  best: ScoredCandidate<TPayload>;
  ranked: ScoredCandidate<TPayload>[];
} {
  if (candidates.length === 0) {
    throw new Error("scoreOneBest requires at least one candidate");
  }

  const ranked = candidates.map(scoreCandidate).sort(compareScoredCandidates);

  return {
    best: ranked[0],
    ranked,
  };
}
