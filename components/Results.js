'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import Ring from './Ring';

const TABS = [['resume', 'Resume lines'], ['titles', 'Job titles'], ['interview', 'Interview practice']];

export default function Results({ bullets, titles, stories, keywords, onEdit, onRestart }) {
  // edits and removals live here; a new set of answers resets them
  const [tab, setTab] = useState('resume');
  const [edits, setEdits] = useState({});
  const [removed, setRemoved] = useState([]);
  const [openWhy, setOpenWhy] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), toast.undo ? 5000 : 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const shown = bullets.filter((b) => !removed.includes(b.id));
  const textOf = (b) => edits[b.id] ?? b.text;
  const allText = () => shown.map((b) => `- ${textOf(b)}`).join('\n');

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      setToast({ message: 'Copied to clipboard' });
    } catch {
      setToast({ message: 'Copying is blocked here. Select the text and copy it by hand.' });
    }
  }

  function remove(id) {
    setRemoved([...removed, id]);
    setToast({ message: 'Line removed', undo: true });
  }

  function undo() {
    setRemoved(removed.slice(0, -1));
    setToast(null);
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
    <>
      <div className="tabs no-print" role="tablist" aria-label="Results">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls="results-panel" onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="split">
        <div id="results-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="no-print">
          {tab === 'resume' && (
            <>
              <h2>Your resume lines</h2>
              <p className="muted">Click any line to edit it. Never claim what you did not do.</p>
              <div className="toolbar">
                <button type="button" className="btn btn-primary btn-sm" disabled={!shown.length} onClick={() => copy(allText())}><Icon name="copy" /> Copy all</button>
                <button type="button" className="btn btn-sm" disabled={!shown.length} onClick={download}><Icon name="download" /> Download</button>
                <button type="button" className="btn btn-sm" disabled={!shown.length} onClick={() => window.print()}><Icon name="print" /> Print or save PDF</button>
              </div>
              {shown.length === 0 && <p className="card">All lines removed. Undo, or edit your answers.</p>}
              {shown.map((b) => (
                <article key={b.id} className="card line">
                  <header><span className="eyebrow">{b.from}</span></header>
                  <textarea aria-label={`Resume line: ${b.from}`} rows={3} value={textOf(b)} onChange={(e) => setEdits({ ...edits, [b.id]: e.target.value })} />
                  <div className="toolbar">
                    <button type="button" className="btn btn-sm" onClick={() => copy(textOf(b))}><Icon name="copy" /> Copy</button>
                    <button type="button" className="btn btn-sm" aria-expanded={openWhy === b.id} onClick={() => setOpenWhy(openWhy === b.id ? null : b.id)}><Icon name="info" /> Why this works</button>
                    <button type="button" className="btn btn-sm" onClick={() => remove(b.id)}><Icon name="trash" /> Remove</button>
                  </div>
                  {openWhy === b.id && <p className="why">{b.why}</p>}
                </article>
              ))}
              {removed.length > 0 && <button type="button" className="btn btn-sm" onClick={undo}>Undo remove</button>}
            </>
          )}

          {tab === 'titles' && (
            <>
              <h2>Civilian titles to search</h2>
              <p className="muted">Each score is the share of that title&apos;s usual keywords your duties cover.</p>
              {titles.slice(0, 5).map((t) => (
                <article key={t.title} className="card title-row">
                  <Ring value={t.score} label={`${t.title} keyword coverage`} />
                  <div>
                    <h3>{t.title}</h3>
                    <p className="muted">{t.missing.length ? `Not yet covered: ${t.missing.join(', ')}` : 'Every usual keyword is covered.'}</p>
                  </div>
                  <Link className="btn btn-sm" href={`/jobs?category=${encodeURIComponent(t.title)}`}>Openings <Icon name="arrow" size={16} /></Link>
                </article>
              ))}
            </>
          )}

          {tab === 'interview' && (
            <>
              <h2>Interview practice</h2>
              <p className="muted">Say each answer out loud. Finish it with a result only you can supply.</p>
              {stories.length === 0 && <p className="card">Add one of the general duties to get practice questions.</p>}
              {stories.map((s) => (
                <article key={s.id} className="card line story">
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

        {/* what the printer gets, whichever tab is open */}
        <div className="print-sheet">
          <h2>Experience</h2>
          <ul>{shown.map((b) => <li key={b.id}>{textOf(b)}</li>)}</ul>
          <h2>Skills</h2>
          <p>{keywords.join(', ')}</p>
        </div>

        <aside className="preview">
          <span className="eyebrow">Keywords you can claim</span>
          <ul className="tags">{keywords.map((k) => <li key={k}>{k}</li>)}</ul>
          <div className="actions">
            <Link className="btn btn-primary btn-sm" href="/match"><Icon name="target" /> Match a posting</Link>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onEdit}>Edit answers</button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onRestart}>Start over</button>
          </div>
        </aside>
      </div>

      {toast && (
        <div className="toast" role="status">
          {toast.message}
          {toast.undo && <button type="button" onClick={undo}>Undo</button>}
        </div>
      )}
    </>
  );
}
