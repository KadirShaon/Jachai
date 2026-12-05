// Intent weights from the Jachai scoring rules: like ×1 · comment ×3 · vote ×5 · ৳100 deposit ×20
export const WEIGHTS = { likes: 1, comments: 3, votes: 5, deposits: 20 };

export function weightedIntent(c) {
  return Object.entries(WEIGHTS).reduce((sum, [k, w]) => sum + (c[k] || 0) * w, 0);
}

// Target = every goal deposit plus 25% engagement headroom; capped at 100.
export function demandScore(c) {
  const target = c.goal * WEIGHTS.deposits * 1.25;
  return Math.min(100, Math.round((100 * weightedIntent(c)) / target));
}

export const taka = (n) => '৳' + n.toLocaleString('en-IN');
export const pct = (a, b) => Math.min(100, Math.round((a / b) * 100));
