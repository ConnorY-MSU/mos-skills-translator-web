'use client';
import { useState } from 'react';
import Link from 'next/link';
import { matchPosting, MAX_POSTING_LENGTH } from '@/lib/match';
import { buildBullets, keywordsOf } from '@/lib/translate';
import { useAnswers } from '@/lib/useAnswers';

export default function Matcher() {
  const [answers] = useAnswers();
  const [posting, setPosting] = useState('');
  const keywords = keywordsOf(buildBullets(answers));
  const result = posting.trim() ? matchPosting(posting, keywords) : null;

  if (!keywords.length) {
    return (
      <p className="card">
        Translate your experience first, so there is something to compare. <Link href="/translate">Start translating</Link>
      </p>
    );
  }

  return (
    <div>
      <label htmlFor="posting"><strong>Paste a job posting</strong></label>
      <textarea id="posting" rows={10} maxLength={MAX_POSTING_LENGTH} value={posting} onChange={(e) => setPosting(e.target.value)} />
      <small>The text stays in your browser. It is not uploaded or saved.</small>

      {result && result.score === null && (
        <p className="card" role="status">None of the skills this site knows about appear in that text. Try pasting the full requirements section.</p>
      )}
      {result && result.score !== null && (
        <div className="card" role="status">
          <div className="row">
            <strong>Keyword match</strong>
            <span>{result.matched.length} of {result.asked.length} ({result.score}%)</span>
          </div>
          <meter min="0" max="100" value={result.score} aria-label="Keyword match" />
          <h3>You already show</h3>
          <ul className="chips">{result.matched.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
          <h3>The posting also asks for</h3>
          <ul className="chips">{result.missing.map((s) => <li key={s} className="tag missing">{s}</li>)}</ul>
          <small>Add a missing skill only if you really have it. This is a simple keyword check, not a prediction of hiring.</small>
        </div>
      )}
    </div>
  );
}
