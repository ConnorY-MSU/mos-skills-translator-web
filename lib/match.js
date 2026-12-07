// Compares a pasted job posting with the user's keywords, the way a simple
// applicant tracking system might: which skills does the posting ask for, and
// which of those does the resume already name?
import { SYNONYMS } from './data.js';

export const MAX_POSTING_LENGTH = 20000;

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// True when `phrase` appears as whole words, ignoring case. A trailing "s" is
// allowed so that "report" and "reports" both count.
export function mentions(text, phrase) {
  return new RegExp(`(^|[^a-z0-9])${escapeRegExp(phrase.toLowerCase())}s?($|[^a-z0-9])`).test(
    text.toLowerCase(),
  );
}

export function skillsIn(text) {
  return Object.entries(SYNONYMS)
    .filter(([skill, others]) => [skill, ...others].some((p) => mentions(text, p)))
    .map(([skill]) => skill);
}

export function matchPosting(posting, myKeywords) {
  const asked = skillsIn(String(posting).slice(0, MAX_POSTING_LENGTH));
  const have = new Set(myKeywords);
  const matched = asked.filter((s) => have.has(s));
  const missing = asked.filter((s) => !have.has(s));
  // null means "nothing recognizable to score", which is not the same as zero
  const score = asked.length === 0 ? null : Math.round((matched.length / asked.length) * 100);
  return { asked, matched, missing, score };
}
