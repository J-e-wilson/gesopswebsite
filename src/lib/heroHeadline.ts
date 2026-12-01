/** Splits a headline into words for a per-word masked reveal, marking which
 * ones fall inside an (admin-editable) accent phrase so the highlight
 * treatment keeps working no matter what the text says. Shared between the
 * public Hero section and the admin editor's live preview, so both always
 * agree on which words get highlighted — kept dependency-free (no React,
 * no motion) so importing it never pulls in unrelated component code. */
export function buildHeadlineWords(headline: string, accent: string | null) {
  const words = headline.split(/\s+/).filter(Boolean);
  const accentWords = accent?.split(/\s+/).filter(Boolean) ?? [];
  if (accentWords.length === 0) return words.map((text) => ({ text, accent: false }));

  let matchStart = -1;
  for (let i = 0; i <= words.length - accentWords.length; i++) {
    if (accentWords.every((w, j) => words[i + j] === w)) {
      matchStart = i;
      break;
    }
  }
  return words.map((text, i) => ({ text, accent: matchStart !== -1 && i >= matchStart && i < matchStart + accentWords.length }));
}
