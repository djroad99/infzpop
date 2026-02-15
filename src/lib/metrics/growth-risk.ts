export interface GrowthRiskResult {
  growth_rate_30d: number;
  trend_slope: number;
  risk_flags: string[];
}

export function calculateGrowthRisk(
  followersStart: number,
  followersEnd: number,
  dailyDeltas?: number[]
): GrowthRiskResult {
  // Growth rate
  const growthRate = followersStart > 0
    ? (followersEnd - followersStart) / followersStart
    : 0;

  // Linear regression on daily deltas for trend
  let trendSlope = 0;
  if (dailyDeltas && dailyDeltas.length > 1) {
    const n = dailyDeltas.length;
    const xMean = (n - 1) / 2;
    const yMean = dailyDeltas.reduce((a, b) => a + b, 0) / n;

    let numerator = 0;
    let denominator = 0;
    for (let i = 0; i < n; i++) {
      numerator += (i - xMean) * (dailyDeltas[i] - yMean);
      denominator += (i - xMean) ** 2;
    }
    trendSlope = denominator !== 0 ? numerator / denominator : 0;
  }

  // Risk flags
  const riskFlags: string[] = [];

  // Sudden spike detection (z-score)
  if (dailyDeltas && dailyDeltas.length > 7) {
    const mean = dailyDeltas.reduce((a, b) => a + b, 0) / dailyDeltas.length;
    const stdDev = Math.sqrt(
      dailyDeltas.reduce((sum, d) => sum + (d - mean) ** 2, 0) / dailyDeltas.length
    );
    if (stdDev > 0) {
      const maxDelta = Math.max(...dailyDeltas);
      const zScore = (maxDelta - mean) / stdDev;
      if (zScore > 3) {
        riskFlags.push('sudden_spike_zscore');
      }
    }
  }

  // High growth rate could be suspicious
  if (growthRate > 0.1) {
    riskFlags.push('high_growth_rate');
  }

  return {
    growth_rate_30d: growthRate,
    trend_slope: trendSlope,
    risk_flags: riskFlags,
  };
}

export function detectERVariance(erValues: number[]): boolean {
  if (erValues.length < 3) return false;

  const mean = erValues.reduce((a, b) => a + b, 0) / erValues.length;
  const variance = erValues.reduce((sum, v) => sum + (v - mean) ** 2, 0) / erValues.length;
  const cv = mean > 0 ? Math.sqrt(variance) / mean : 0;

  return cv > 0.5; // High coefficient of variation
}

export function detectHighSponsoredRatio(sponsoredCount: number, totalPosts: number): boolean {
  if (totalPosts === 0) return false;
  return sponsoredCount / totalPosts > 0.3;
}
