import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildBullets, buildStories, clampTeam, keywordsOf, rankTitles } from '../lib/translate.js';
import { matchPosting, mentions } from '../lib/match.js';
import { categorize, filterJobs, normalize, safeUrl } from '../lib/jobs.js';

const answers = { mos: '0331', rank: 'E-3 / E-4', duties: ['lead', 'special'], teamSize: 4, equipment: 'mid', safe: false };

test('builds a resume line with the team size and unit filled in', () => {
  const [lead] = buildBullets(answers);
  assert.equal(
    lead.text,
    'Led a 4-person crew-served weapons team, assigning tasks, enforcing standards, and holding every member accountable for results.',
  );
});

test('safe wording leaves out the unit type', () => {
  const [lead] = buildBullets({ ...answers, safe: true });
  assert.ok(!lead.text.includes('weapons'));
});

test('an unknown specialty produces nothing instead of crashing', () => {
  assert.deepEqual(buildBullets({ ...answers, mos: 'nope' }), []);
  assert.deepEqual(buildStories({ ...answers, mos: null }), []);
});

test('team size stays in range', () => {
  assert.equal(clampTeam(0), 1);
  assert.equal(clampTeam(999), 40);
  assert.equal(clampTeam('abc'), 1);
});

test('titles are ranked by keyword coverage', () => {
  const ranked = rankTitles(keywordsOf(buildBullets(answers)));
  assert.ok(ranked.length > 0);
  assert.ok(ranked.every((t, i) => i === 0 || ranked[i - 1].score >= t.score));
});

test('posting match separates matched and missing skills', () => {
  const result = matchPosting('We need leadership and inventory experience.', ['Team Leadership']);
  assert.deepEqual(result.matched, ['Team Leadership']);
  assert.deepEqual(result.missing, ['Inventory Control']);
  assert.equal(result.score, 50);
});

test('a posting with no known skills has no score', () => {
  assert.equal(matchPosting('Bake bread.', ['Training']).score, null);
});

test('matching uses whole words', () => {
  assert.equal(mentions('constraint', 'train'), false);
  assert.equal(mentions('You will train staff', 'train'), true);
});

test('job feed is cleaned and unsafe links are dropped', () => {
  const jobs = normalize({
    jobs: [
      { id: 1, jobTitle: 'Operations Analyst &amp; Lead', companyName: 'A', url: 'https://x.test/1' },
      { id: 2, jobTitle: 'Bad', companyName: 'B', url: 'javascript:alert(1)' },
    ],
  });
  assert.equal(jobs.length, 1);
  assert.equal(jobs[0].title, 'Operations Analyst & Lead');
  assert.equal(safeUrl('http://x.test'), null);
  assert.deepEqual(normalize(null), []);
});

test('jobs can be filtered by category and search', () => {
  const jobs = categorize([
    { id: '1', title: 'Logistics Coordinator', company: 'Acme' },
    { id: '2', title: 'Copywriter', company: 'Beta' },
  ]);
  assert.equal(filterJobs(jobs, { category: 'Logistics Coordinator' }).length, 1);
  assert.equal(filterJobs(jobs, { search: 'beta' }).length, 1);
});

test('interview cards respect safe wording and read correctly', () => {
  const [story] = buildStories({ ...answers, safe: true, rank: 'E-5' });
  assert.equal(story.situation, 'As an E-5 on a team, I led a team.');
});

test('a title is categorized by whole phrases only', () => {
  const [ml] = categorize([{ id: '1', title: 'Machine Learning Engineer' }]);
  assert.deepEqual(ml.categories, []);
});
