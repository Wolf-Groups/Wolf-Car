/** Whether a text holds Arabic letters: a product name like "G700 جيتور - شبك امامي" then reads right to left. */
export const hasArabic = (text: string): boolean => /[\u0600-\u06FF]/.test(text);

/**
 * One spelling for comparing names typed by different people: no direction
 * marks, tatweel or short vowels, one form of alef, teh marbuta and yeh,
 * lower-case Latin letters, single spaces.
 */
export function foldArabic(text: string): string {
  return text
    .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\u0640\u064b-\u0652]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}
