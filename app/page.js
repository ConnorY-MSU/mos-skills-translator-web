import Link from 'next/link';

export default function Home() {
  return (
    <>
      <h1>Say what you did. Get understood.</h1>
      <p>Civilian employers often do not know what a fire team leader does. This tool turns your specialty and duties into language they recognize.</p>
      <div className="actions">
        <Link className="button primary" href="/translate">Start translating</Link>
        <Link className="button" href="/jobs">Browse live jobs</Link>
      </div>
      <div className="cards">
        <div className="card"><strong>1. Translate</strong><span>Tap your specialty and duties and get editable resume lines.</span></div>
        <div className="card"><strong>2. Match</strong><span>Paste a job posting and see which of its keywords you cover.</span></div>
        <div className="card"><strong>3. Search</strong><span>See current openings grouped by the civilian titles that fit.</span></div>
      </div>
      <p><small>No account needed. Your answers stay in your browser.</small></p>
    </>
  );
}
