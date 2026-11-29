/**
 * Shared SEO helpers.
 *
 * Meta descriptions should stay close to Google's ~155-160 character
 * display limit — this trims a (possibly translated) string at the last
 * whole word before the limit instead of cutting mid-word, so it works
 * for any locale's translated copy without per-language hardcoding.
 */
export function truncateDescription(text: string, max = 157): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim() + "…";
}
