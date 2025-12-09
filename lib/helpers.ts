// Calculate percentage (returns 0–100)
export function calcPercentage(part: number, total: number): number {
  if (total === 0) return 0;
  return (part / total) * 100;
}

// Calculate total hours played from an array of games
export function totalHours(games: { hours: number }[]): number {
  return games.reduce((sum, game) => sum + game.hours, 0);
}

// Get top 3 games with highest recentHours
export function getTopThreeRecentlyPlayed<T extends { recentHours: number }>(
  games: T[]
): T[] {
  return [...games].sort((a, b) => b.recentHours - a.recentHours).slice(0, 3);
}

// Get the most recently opened game
export function getMostRecentlyOpened<T extends { lastOpened: string }>(
  games: T[]
): T {
  return [...games].sort(
    (a, b) =>
      new Date(b.lastOpened).getTime() - new Date(a.lastOpened).getTime()
  )[0];
}

// Parse date string into readable format
export function formatLastOpened(dateStr: string): string {
  const date = new Date(dateStr);

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Monthly totals aggregation
export function getMonthlyTotals(games: { monthlyHours?: number[] }[]) {
  const totals: number[] = Array(12).fill(0);

  games.forEach((game) => {
    if (!game.monthlyHours) return;
    game.monthlyHours.forEach((h, i) => {
      totals[i] += h;
    });
  });

  return totals;
}
