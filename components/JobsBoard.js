'use client';
import { useEffect, useState } from 'react';
import { TITLES } from '@/lib/data';
import { countByCategory, filterJobs } from '@/lib/jobs';

export default function JobsBoard({ initialCategory }) {
  const [state, setState] = useState({ status: 'loading', jobs: [] });
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState('');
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

  if (state.status === 'loading') return <p role="status">Loading current listings...</p>;
  if (state.status === 'error') {
    return (
      <div className="card" role="alert">
        <p>The job feed could not be reached. Your resume lines are not affected.</p>
        <button type="button" onClick={() => { setState({ status: 'loading', jobs: [] }); setAttempt(attempt + 1); }}>Try again</button>
      </div>
    );
  }

  const rows = countByCategory(state.jobs);
  const most = Math.max(1, ...rows.map((r) => r.count));
  const jobs = filterJobs(state.jobs, { category, search });

  return (
    <div>
      <h2>Where the openings are</h2>
      <p>Current listings that look like each civilian title. Select a bar to filter.</p>
      <div className="chart">
        {rows.map((r) => (
          <button key={r.category} type="button" className="bar" aria-pressed={category === r.category} onClick={() => setCategory(category === r.category ? '' : r.category)}>
            <span>{r.category}</span>
            <span className="track"><span style={{ width: `${(r.count / most) * 100}%` }} /></span>
            <span>{r.count}</span>
          </button>
        ))}
      </div>

      <div className="filters">
        <label>
          Title
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All listings</option>
            {TITLES.map((t) => <option key={t.title} value={t.title}>{t.title}</option>)}
          </select>
        </label>
        <label>
          Search
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="job or company" />
        </label>
      </div>

      <p role="status">{jobs.length} of {state.jobs.length} listings</p>
      {jobs.length === 0 && <p className="card">No current listings match. Try another title or clear the search.</p>}
      {jobs.map((j) => (
        <article key={j.id} className="card">
          <strong>{j.title}</strong>
          <span>{[j.company, j.location, j.level, j.posted].filter(Boolean).join(' | ')}</span>
          <a href={j.url} target="_blank" rel="noopener noreferrer">View and apply on Jobicy</a>
        </article>
      ))}
      <p><small>Listings come from <a href="https://jobicy.com" target="_blank" rel="noopener noreferrer">Jobicy</a> (US remote jobs), refreshed about every six hours.</small></p>
    </div>
  );
}
