// Pure functions that turn a user's answers into civilian language.
// They have no React or browser code, so they can be unit tested.
import { DUTIES, EQUIPMENT_VALUES, MOS, TITLES } from './data.js';

export const SPECIAL_ID = 'special';
export const MIN_TEAM = 1;
export const MAX_TEAM = 40;

export function findMos(code) {
  return MOS.find((m) => m.code === code) ?? null;
}

// The duties on offer for a specialty: the shared ones plus its own.
export function dutiesFor(code) {
  const mos = findMos(code);
  if (!mos) return DUTIES;
  const special = {
    id: SPECIAL_ID,
    label: mos.special.label,
    bullet: mos.special.bullet,
    safe: mos.special.bullet,
    why: 'This is the technical skill from your specialty that most civilians never hear about, so naming it sets you apart.',
    keywords: mos.special.keywords,
  };
  return [...DUTIES, special];
}

export function clampTeam(n) {
  const value = Math.round(Number(n));
  if (!Number.isFinite(value)) return MIN_TEAM;
  return Math.min(MAX_TEAM, Math.max(MIN_TEAM, value));
}

function fill(template, mos, answers) {
  const value = EQUIPMENT_VALUES.find((v) => v.id === answers.equipment) ?? EQUIPMENT_VALUES[1];
  return template
    .replace('{n}', String(clampTeam(answers.teamSize)))
    .replace('{team}', mos.team)
    .replace('{value}', value.phrase);
}

// Returns one resume line per chosen duty, in the order the duties are listed.
export function buildBullets(answers) {
  const mos = findMos(answers.mos);
  if (!mos) return [];
  return dutiesFor(mos.code)
    .filter((d) => answers.duties.includes(d.id))
    .map((d) => ({
      id: d.id,
      from: d.label,
      text: fill(answers.safe ? d.safe : d.bullet, mos, answers),
      why: d.why,
      keywords: d.keywords,
    }));
}

export function keywordsOf(bullets) {
  return [...new Set(bullets.flatMap((b) => b.keywords))];
}

// Ranks civilian titles by the share of their usual keywords the user covers.
export function rankTitles(keywords) {
  const have = new Set(keywords);
  return TITLES.map((t) => {
    const matched = t.keywords.filter((k) => have.has(k));
    return {
      title: t.title,
      score: Math.round((matched.length / t.keywords.length) * 100),
      matched,
      missing: t.keywords.filter((k) => !have.has(k)),
    };
  })
    .filter((t) => t.score > 0)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}

// "As an E-5", "As an officer": ranks start with a vowel sound.
function roleOf(rank) {
  return rank === 'Officer' ? 'As an officer' : `As an ${rank.replace(' and above', ' or above')}`;
}

// Interview practice cards in Situation, Task, Action, Result form. The result
// is left blank on purpose: only the veteran knows what actually happened.
export function buildStories(answers) {
  const mos = findMos(answers.mos);
  if (!mos) return [];
  return DUTIES.filter((d) => answers.duties.includes(d.id)).map((d) => ({
    id: d.id,
    question: d.question,
    situation: `${roleOf(answers.rank)} on a ${answers.safe ? 'team' : mos.team}, I ${d.label.charAt(0).toLowerCase()}${d.label.slice(1)}.`,
    task: d.task,
    action: d.action,
  }));
}
