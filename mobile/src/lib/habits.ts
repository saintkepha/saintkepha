/**
 * Pure habit logic: day keys, streaks and completion rates.
 * No React or Expo imports, so it runs in unit tests and can be mirrored on the watch.
 */

export type Reminder = { hour: number; minute: number };

export type Habit = {
  id: string;
  name: string;
  detail: string;
  reminder: Reminder | null;
  createdAt: string; // day key
};

/** Days a habit was completed, keyed by habit id. Each list holds YYYY-MM-DD day keys. */
export type Log = Record<string, string[]>;

const pad = (n: number) => String(n).padStart(2, '0');

/** Local calendar day as YYYY-MM-DD (never UTC, so late-night ticks land on the right day). */
export function dayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Parses a day key as a local date at noon, which is safe across DST changes. */
export function fromKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

export function addDays(key: string, n: number): string {
  const d = fromKey(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

/**
 * Current streak ending today. If today is not done yet the streak still counts
 * up to yesterday, so an unticked morning doesn't show 0.
 */
export function currentStreak(days: Iterable<string>, today: string = dayKey()): number {
  const set = new Set(days);
  let cursor = set.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (set.has(cursor)) {
    n++;
    cursor = addDays(cursor, -1);
  }
  return n;
}

export function longestStreak(days: Iterable<string>): number {
  const sorted = [...new Set(days)].sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sorted) {
    run = prev !== null && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

/** Share of the last `span` days (ending today) that were completed, 0..1. */
export function completionRate(days: Iterable<string>, span = 7, today: string = dayKey()): number {
  const set = new Set(days);
  let done = 0;
  for (let i = 0; i < span; i++) if (set.has(addDays(today, -i))) done++;
  return done / span;
}

/** Adds or removes `day` from the list; returns a new sorted list. */
export function toggleDay(days: string[], day: string): string[] {
  const set = new Set(days);
  if (set.has(day)) set.delete(day);
  else set.add(day);
  return [...set].sort();
}

/** How many habits were completed on each of the last `span` days, oldest first. */
export function dailyTotals(habits: Habit[], log: Log, span: number, today: string = dayKey()) {
  const out: { day: string; done: number; total: number }[] = [];
  for (let i = span - 1; i >= 0; i--) {
    const day = addDays(today, -i);
    const active = habits.filter((h) => h.createdAt <= day);
    const done = active.filter((h) => (log[h.id] ?? []).includes(day)).length;
    out.push({ day, done, total: active.length });
  }
  return out;
}

export function newId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}
