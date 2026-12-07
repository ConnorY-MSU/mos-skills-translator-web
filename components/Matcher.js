'use client';
import { useState } from 'react';
import Link from 'next/link';
import { matchPosting, MAX_POSTING_LENGTH } from '@/lib/match';
import { buildBullets, keywordsOf } from '@/lib/translate';
import { useAnswers } from '@/lib/useAnswers';
import Icon from './Icon';
import Ring from './Ring';

const SAMPLE = 'We are hiring an Operations Supervisor. You will bring strong leadership, supervise a team of six, own inventory and equipment accountability, coordinate cross-functional partners, manage risk, train new hires, and send weekly reports to stakeholders.';

export default function Matcher() {
  const [answers] = useAnswers();
  const [posting, setPosting] = useState('');
  const keywords = keywordsOf(buildBullets(answers));
  const result = posting.trim() ? matchPosting(posting, keywords) : null;

  if (!keywords.length) {
    return (
      <div className="card empty">
        <Icon name="translate" size={40} />
        <h2>Translate your experience first</h2>
        <p className="muted">Then there is something to compare a posting against.</p>
        <Link className="btn btn-primary" href="/translate">Start translating <Icon name="arrow" /></Link>
      </div>
    );
  }

  return (
    <div className="split">
      <section className="panel">
        <label htmlFor="posting"><h3>Paste a job posting</h3></label>
        <textarea id="posting" rows={12} maxLength={MAX_POSTING_LENGTH} value={posting} placeholder="Paste the description and requirements here" onChange={(e) => setPosting(e.target.value)} />
        <div className="toolbar" style={{ marginTop: 12 }}>
          <button type="button" className="btn btn-sm" onClick={() => setPosting(SAMPLE)}>Try a sample</button>
          <button type="button" className="btn btn-sm" disabled={!posting} onClick={() => setPosting('')}>Clear</button>
        </div>
        <p className="muted"><Icon name="lock" size={14} /> The text stays in your browser. It is not uploaded or saved.</p>
      </section>

      <aside className="card" aria-live="polite">
        {!result && <p className="muted">Your match appears here as soon as you paste a posting.</p>}
        {result && result.score === null && <p>None of the skills this site knows about appear in that text. Try pasting the full requirements section.</p>}
        {result && result.score !== null && (
          <>
            <div className="score-head">
              <Ring value={result.score} label="Keyword match" size={96} />
              <div>
                <h3>Keyword match</h3>
                <p className="muted">{result.matched.length} of {result.asked.length} skills in the posting</p>
              </div>
            </div>
            <h3>You already show</h3>
            {result.matched.length ? <ul className="tags">{result.matched.map((s) => <li key={s}>{s}</li>)}</ul> : <p className="muted">None yet.</p>}
            <h3 style={{ marginTop: 18 }}>The posting also asks for</h3>
            {result.missing.length ? <ul className="tags">{result.missing.map((s) => <li key={s} className="missing">{s}</li>)}</ul> : <p className="muted">Nothing else we recognize.</p>}
            <p className="fine" style={{ marginTop: 18 }}>Add a missing skill only if you really have it. This is a simple keyword check, not a prediction of hiring.</p>
          </>
        )}
      </aside>
    </div>
  );
}
