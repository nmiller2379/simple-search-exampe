export function normalizeText(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/-/g, " ")
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, " ");
}

export function createSearchTokens(text) {
  return [...new Set(normalizeText(text).split(" ").filter(Boolean))];
}

export function escapeRegex(text) {
  return text.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
}
