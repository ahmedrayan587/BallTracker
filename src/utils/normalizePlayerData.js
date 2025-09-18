// utils/normalizePlayerData.js

export function normalizePlayerData(rawPlayers, season = "2024-2025") {
  if (!Array.isArray(rawPlayers)) return [];

  // First normalize
  const normalized = rawPlayers.map((p, idx) => ({
    id: p.stats?.Count || `${p.stats?.Name}-${p.stats?.Team}-${season}-${idx}`, // unique id
    ...p.stats,

    // Shooting
    Goals: p.shooting?.Goals || "0",
    xG: p.shooting?.xG || "0",
    Shots: p.shooting?.Shots || "0",
    TargetShots: p.shooting?.TargetShots || "0",
    AverageDistance: p.shooting?.AverageDistance || "0",
    FreeKicks: p.shooting?.FreeKicks || "0",

    // Passing
    Assists: p.passing?.Ast || "0",
    xAG: p.passing?.xAG || "0",
    KeyPasses: p.passing?.KeyPasses || "0",
    ProgressivePasses: p.passing?.ProgressivePasses || "0",
    SuccessfulPasses: p.passing?.Completed || "0",
    TotalPasses: p.passing?.Attempted || "0",

    // Defense
    SuccessfulTackles: p.defense?.TacklesWon || "0",
    Interceptions: p.defense?.Interceptions || "0",
    Clearances: p.defense?.Clearances || "0",
    Blocks: p.defense?.Blocks || "0",

    // Possession
    Touches: p.possession?.Touches || "0",
    SuccessfulTakeOns: p.possession?.SuccessfulTakeOns || "0",

    // Discipline
    YellowCard: p.misc?.YellowCard || "0",
    RedCard: p.misc?.RedCard || "0",

    // Inject season
    Season: season,

    // Keep raw
    raw: p,
  }));

  // 🚀 Remove duplicates by Name + Team + Season
  const unique = [];
  const seen = new Set();

  for (const player of normalized) {
    const key = `${player.Name}-${player.Team}-${player.Season}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(player);
    }
  }

  return unique;
}
