export const WORD_CATEGORIES = [
  "Noun",
  "Verb",
  "Adjective",
  "Adverb",
  "Phrase",
  "Idiom",
  "Preposition",
  "Conjunction",
  "Other",
] as const;

export type WordCategory = (typeof WORD_CATEGORIES)[number];
