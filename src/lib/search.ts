/** Forgiving search (the console"s own, `console/src/lib/search.ts` in the product: keep the two equal): the words in any order, accents and
 *  capitals ignored — and, only when nothing matches as typed, one or two slips of the finger
 *  ("secrutiy" finds Security). Pure, so it is tested. */
export const fold = (text: string): string => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export const wordsOf = (query: string): string[] => fold(query).split(/\s+/).filter(Boolean);

/** How many slips a word of this length may have: a short one none, or it would match anything. */
const slips = (word: string): number => (word.length < 4 ? 0 : word.length < 7 ? 1 : 2);

/** Letters wrong, missing, extra or swapped between two words; stops counting past ``most``. */
export function apart(a: string, b: string, most: number): number {
  if (Math.abs(a.length - b.length) > most) return most + 1;
  let before: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const same = a[i - 1] === b[j - 1] ? 0 : 1;
      let cost = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + same);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cost = Math.min(cost, before[j - 2] + 1);
      row.push(cost);
    }
    if (Math.min(...row) > most) return most + 1;
    before = last;
    last = row;
  }
  return last[b.length];
}

/** The typed word is almost one of these, or almost the start of one. The first letter must be right. */
export function nearly(word: string, text: string): boolean {
  const most = slips(word);
  return most > 0 && fold(text).split(/[^\p{L}\p{N}]+/u).some((t) => t[0] === word[0]
    && [t, t.slice(0, word.length)].some((part) => apart(word, part, most) <= most));
}

/** The rows a search finds, in the order given. */
export function search<T>(rows: T[], query: string, textOf: (row: T) => (string | null | undefined)[]): T[] {
  const words = wordsOf(query);
  if (!words.length) return rows;
  const text = rows.map((r) => textOf(r).filter(Boolean).join(" "));
  const exact = rows.filter((_, i) => words.every((x) => fold(text[i]).includes(x)));
  return exact.length ? exact : rows.filter((_, i) => words.every((x) => fold(text[i]).includes(x) || nearly(x, text[i])));
}
