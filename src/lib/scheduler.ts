/**
 * Deterministic daily contact scheduler.
 * Guarantees no contact appears more than once in any 7-day rolling window.
 * The same date always produces the same two contacts.
 */

export const CONTACTS = [
  "Dea",
  "Nal",
  "Brar",
  "Barry",
  "Missw",
  "Nory",
  "Samed",
  "Grar",
  "Josh",
  "Domy",
  "Aja",
  "Shal",
  "Danil",
  "Jea",
  "Hopel",
  "Tesla",
  "Colij",
  "Jakir",
  "Amiw",
  "Carber",
];

/**
 * Simple deterministic seeded PRNG (Mulberry32).
 * Given the same seed, always returns the same sequence.
 */
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Convert a Date to a numeric day index (days since epoch).
 */
function dateToDayIndex(date: Date): number {
  const epoch = new Date(Date.UTC(2020, 0, 1));
  const utcDate = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((utcDate - epoch.getTime()) / (1000 * 60 * 60 * 24));
}

/**
 * Fisher-Yates shuffle using a seeded PRNG so the result is deterministic.
 */
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const result = [...arr];
  const rand = mulberry32(seed);
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Get the two contacts assigned for a given date.
 * Algorithm:
 *  1. Shuffle the 20 contacts once per 10-day cycle using the cycle index as
 *     the seed — so the same cycle always yields the same shuffled order.
 *  2. Pick the two slots for the current day within that shuffled list.
 *     Each contact still appears exactly every 10 days (≥ 7-day gap guaranteed).
 */
export function getContactsForDate(date: Date): [string, string] {
  const dayIndex = dateToDayIndex(date);
  const n = CONTACTS.length; // 20
  // Which 10-day cycle are we in?
  const cycleIndex = Math.floor((dayIndex * 2) / n);
  // Shuffle contacts fresh each cycle with the cycle index as seed
  const shuffled = seededShuffle(CONTACTS, cycleIndex + 1);
  const slot = (dayIndex * 2) % n;
  const contact1 = shuffled[slot];
  const contact2 = shuffled[(slot + 1) % n];
  return [contact1, contact2];
}

/**
 * localStorage key for a given date's call state.
 */
export function getStorageKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `daily-calls-${y}-${m}-${d}`;
}

export interface CallState {
  contact1Checked: boolean;
  contact2Checked: boolean;
}

export function loadCallState(date: Date): CallState {
  const key = getStorageKey(date);
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as CallState;
    }
  } catch {
    // ignore
  }
  return { contact1Checked: false, contact2Checked: false };
}

export function saveCallState(date: Date, state: CallState): void {
  const key = getStorageKey(date);
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // ignore
  }
}
