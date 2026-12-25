export function getLocalDateKey(offsetDays = 0): string {
  const d = new Date();
  if (offsetDays !== 0) {
    d.setDate(d.getDate() + offsetDays);
  }
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getRecentDateKeys(days = 84): string[] {
  const keys: string[] = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    keys.push(getLocalDateKey(-i));
  }
  return keys;
}

export function getEffectiveStreak(currentStreak: number, lastActiveDate: string): number {
  if (!lastActiveDate || currentStreak <= 0) return 0;
  const today = getLocalDateKey(0);
  const yesterday = getLocalDateKey(-1);
  if (lastActiveDate === today || lastActiveDate === yesterday) {
    return currentStreak;
  }
  return 0;
}

export function computeNextStreak(
  prevCurrent: number,
  prevLongest: number,
  lastActiveDate: string,
  todayKey = getLocalDateKey(0)
): { currentStreak: number; longestStreak: number; lastActiveDate: string } {
  const yesterday = getLocalDateKey(-1);
  let nextCurrent = 1;

  if (lastActiveDate === todayKey) {
    nextCurrent = Math.max(1, prevCurrent);
  } else if (lastActiveDate === yesterday) {
    nextCurrent = Math.max(1, prevCurrent) + 1;
  } else {
    nextCurrent = 1;
  }

  const nextLongest = Math.max(prevLongest, nextCurrent);
  return {
    currentStreak: nextCurrent,
    longestStreak: nextLongest,
    lastActiveDate: todayKey,
  };
}

export function formatShortDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getUserInitials(name: string | null | undefined, email?: string | null): string {
  const source = (name || email || 'U').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}
