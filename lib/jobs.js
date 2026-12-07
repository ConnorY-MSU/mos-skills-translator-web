// Turns the Jobicy public feed into the small shape this site needs, and ranks
// listings against civilian titles.
import { TITLES } from './data.js';
import { mentions } from './match.js';

export const FEED_URL = 'https://jobicy.com/api/v2/remote-jobs?count=100&geo=usa';
export const SIX_HOURS = 60 * 60 * 6;

const ENTITIES = { '&amp;': '&', '&#038;': '&', '&#8211;': '-', '&#8212;': '-', '&#8217;': "'", '&quot;': '"', '&#39;': "'", '&lt;': '<', '&gt;': '>' };

export function plain(text) {
  return String(text ?? '')
    .replace(/&#?\w+;/g, (e) => ENTITIES[e] ?? ' ')
    .trim();
}

// Only https links are passed through, so a bad feed cannot inject a script URL.
export function safeUrl(url) {
  return typeof url === 'string' && url.startsWith('https://') ? url : null;
}

export function normalize(feed) {
  const jobs = Array.isArray(feed?.jobs) ? feed.jobs : [];
  return jobs
    .map((j) => ({
      id: String(j.id),
      title: plain(j.jobTitle),
      company: plain(j.companyName),
      location: plain(j.jobGeo),
      level: plain(j.jobLevel),
      posted: String(j.pubDate ?? '').slice(0, 10),
      url: safeUrl(j.url),
    }))
    .filter((j) => j.title && j.url);
}

// Which civilian titles does a listing's title look like?
export function categoriesOf(jobTitle) {
  return TITLES.filter((t) => t.match.some((phrase) => mentions(jobTitle, phrase))).map((t) => t.title);
}

export function categorize(jobs) {
  return jobs.map((j) => ({ ...j, categories: categoriesOf(j.title) }));
}

export function filterJobs(jobs, { category = '', search = '' } = {}) {
  const needle = search.trim().toLowerCase();
  return jobs.filter(
    (j) =>
      (!category || j.categories.includes(category)) &&
      (!needle || `${j.title} ${j.company}`.toLowerCase().includes(needle)),
  );
}

export function countByCategory(jobs) {
  return TITLES.map((t) => ({
    category: t.title,
    count: jobs.filter((j) => j.categories.includes(t.title)).length,
  }))
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count);
}
