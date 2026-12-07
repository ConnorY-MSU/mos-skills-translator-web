'use client';
import { useEffect, useState } from 'react';
import { TITLES } from '@/lib/data';
import { countByCategory, filterJobs } from '@/lib/jobs';
import Icon from './Icon';

const PAGE = 15;

export default function JobsBoard({ initialCategory }) {
  const [state, setState] = useState({ status: 'loading', jobs: [] });
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/jobs', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data) => setState({ status: 'ready', jobs: data.jobs }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', jobs: [] });
      });
    return () => controller.abort();
  }, [attempt]);

  if (state.status === 'loading') {
    return (
      <div role="status" aria-label="Loading current listings">
        {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton" />)}
      </div>
    );
  }
  if (state.status === 'error') {
    return (
      <div className="card empty" role="alert">
        <h2>The job feed could not be reached</h2>
        <p className="muted">Your resume lines are not affected.</p>
        <button type="button" className="btn btn-primary" onClick={() => { setState({ status: 'loading', jobs: [] }); setAttempt(attempt + 1); }}>Try again</button>
      </div>
    );
  }

  const rows = countByCategory(state.jobs);
  const most = Math.max(1, ...rows.map((r) => r.count));
  // listings that fit a translated title come first; the rest keep feed order
  const jobs = filterJobs(state.jobs, { category, search })
    .toSorted((a, b) => Math.min(1, b.categories.length) - Math.min(1, a.categories.length));
  const fitting = state.jobs.filter((j) => j.categories.length).length;
  const choose = (value) => { setCategory(value); setLimit(PAGE); };

  return (
    <>
      <div className="stats">
        <div className="card stat"><b>{state.jobs.length}</b><span>current US remote listings</span></div>
        <div className="card stat"><b>{fitting}</b><span>match a translated title</span></div>
        <div className="card stat"><b>{rows.length}</b><span>civilian titles hiring now</span></div>
      </div>

      <section className="card">
        <h2>Where the openings are</h2>
        <p className="muted">Number of listings that look like each title. Select a bar to filter.</p>
        <div className="chart">
          {rows.map((r) => (
            <button key={r.category} type="button" className="bar" aria-pressed={category === r.category} onClick={() => choose(category === r.category ? '' : r.category)}>
              <span>{r.category}</span>
              <span className="track"><span style={{ width: `${(r.count / most) * 100}%` }} /></span>
              <span>{r.count}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="filters">
        <label>
          Civilian title
          <select value={category} onChange={(e) => choose(e.target.value)}>
            <option value="">All listings</option>
            {TITLES.map((t) => <option key={t.title} value={t.title}>{t.title}</option>)}
          </select>
        </label>
        <label>
          Search
          <input type="search" value={search} onChange={(e) => { setSearch(e.target.value); setLimit(PAGE); }} placeholder="Job title or company" />
        </label>
      </div>

      <p className="muted" role="status">Showing {Math.min(limit, jobs.length)} of {jobs.length} listings</p>
      {jobs.length === 0 && <p className="card">No current listings match. Try another title or clear the search.</p>}
      {jobs.slice(0, limit).map((j) => (
        <article key={j.id} className="card job">
          <span className="avatar" aria-hidden="true">{j.company.charAt(0).toUpperCase() || '?'}</span>
          <div>
            <h3>{j.title}</h3>
            <p className="muted">{[j.company, j.location, j.level, j.posted && `Posted ${j.posted}`].filter(Boolean).join('  ·  ')}</p>
            {j.categories.length > 0 && <ul className="tags">{j.categories.map((c) => <li key={c}>{c}</li>)}</ul>}
          </div>
          <a className="btn btn-sm" href={j.url} target="_blank" rel="noopener noreferrer">View on Jobicy <Icon name="external" size={15} /></a>
        </article>
      ))}
      {jobs.length > limit && <button type="button" className="btn" onClick={() => setLimit(limit + PAGE)}>Show more</button>}
      <p className="fine">Listings come from <a href="https://jobicy.com" target="_blank" rel="noopener noreferrer">Jobicy</a> (US remote jobs), refreshed about every six hours.</p>
    </>
  );
}
