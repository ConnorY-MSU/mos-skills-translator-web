'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Results({ bullets, titles, stories, keywords }) {
  // edits and removals live here; a new set of answers resets them
  const [edits, setEdits] = useState({});
  const [removed, setRemoved] = useState([]);
  const [openWhy, setOpenWhy] = useState(null);
  const [status, setStatus] = useState('');

  const shown = bullets.filter((b) => !removed.includes(b.id));
  const textOf = (b) => edits[b.id] ?? b.text;
  const allText = () => shown.map((b) => `- ${textOf(b)}`).join('\n');

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied to clipboard.');
    } catch {
      setStatus('Copying is blocked in this browser. Select the text and copy it by hand.');
    }
  }

  function download() {
    const blob = new Blob([`${allText()}\n\nKeywords: ${keywords.join(', ')}\n`], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'resume-lines.txt';
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <div>
      <h2>Your resume lines</h2>
      <p>Edit anything that does not sound like you. Never claim what you did not do.</p>
      {shown.map((b) => (
        <article key={b.id} className="card">
          <small>From: {b.from}</small>
          <textarea aria-label={`Resume line: ${b.from}`} rows={3} value={textOf(b)} onChange={(e) => setEdits({ ...edits, [b.id]: e.target.value })} />
          <div className="actions no-print">
            <button type="button" onClick={() => copy(textOf(b))}>Copy</button>
            <button type="button" aria-expanded={openWhy === b.id} onClick={() => setOpenWhy(openWhy === b.id ? null : b.id)}>Why this works</button>
            <button type="button" onClick={() => setRemoved([...removed, b.id])}>Remove</button>
          </div>
          {openWhy === b.id && <p className="note">{b.why}</p>}
        </article>
      ))}
      {removed.length > 0 && (
        <button type="button" className="no-print" onClick={() => setRemoved(removed.slice(0, -1))}>Undo remove</button>
      )}
      <div className="actions no-print">
        <button type="button" disabled={!shown.length} onClick={() => copy(allText())}>Copy all</button>
        <button type="button" disabled={!shown.length} onClick={download}>Download .txt</button>
        <button type="button" onClick={() => window.print()}>Print or save as PDF</button>
      </div>
      <p role="status" className="status">{status}</p>

      <h2>Keywords you can claim</h2>
      <ul className="chips">{keywords.map((k) => <li key={k} className="tag">{k}</li>)}</ul>

      <h2>Civilian titles to search</h2>
      <p>The bar shows how many of each title&apos;s usual keywords your duties cover.</p>
      {titles.slice(0, 5).map((t) => (
        <div key={t.title} className="card">
          <div className="row">
            <strong>{t.title}</strong>
            <span>{t.score}%</span>
          </div>
          <meter min="0" max="100" value={t.score} aria-label={`${t.title} keyword coverage`} />
          {t.missing.length > 0 && <small>Not yet covered: {t.missing.join(', ')}</small>}
          <Link className="no-print" href={`/jobs?category=${encodeURIComponent(t.title)}`}>See live listings</Link>
        </div>
      ))}

      {stories.length > 0 && (
        <>
          <h2>Interview practice</h2>
          {stories.map((s) => (
            <article key={s.id} className="card">
              <h3>{s.question}</h3>
              <dl>
                <dt>Situation</dt><dd>{s.situation}</dd>
                <dt>Task</dt><dd>{s.task}</dd>
                <dt>Action</dt><dd>{s.action}</dd>
                <dt>Result</dt><dd className="blank">Add one result you are proud of.</dd>
              </dl>
            </article>
          ))}
        </>
      )}
    </div>
  );
}
