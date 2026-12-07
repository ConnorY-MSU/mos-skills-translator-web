import Image from 'next/image';
import Link from 'next/link';
import HeroCard from '@/components/HeroCard';
import Icon from '@/components/Icon';
import Ring from '@/components/Ring';
import Specialties from '@/components/Specialties';
import { srcOf } from '@/lib/photos';

const STEPS = [
  ['01', 'Choose your job', 'Pick your specialty and rank, then tap the duties that were really yours.'],
  ['02', 'Get civilian language', 'Resume lines build as you go, each with a plain reason it works.'],
  ['03', 'Aim it at openings', 'Check a posting for missing keywords and browse titles that fit.'],
];

const FAQ = [
  ['Does AI write my resume?', 'No. Lines come from written templates filled with your answers, so you can see exactly where each one came from.'],
  ['Where does my information go?', 'Your answers are saved only in your own browser. Job postings you paste are never uploaded.'],
  ['What about sensitive work?', 'Turn on classification-safe wording to leave out unit types and operational detail. You are still responsible for what you disclose.'],
  ['Which specialties are covered?', 'Five so far: 0311, 0331, 0341, 0321 and 0372.'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src={srcOf('hero')} alt="" fill priority sizes="100vw" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="kicker">For Marine infantry and special operations veterans</span>
            <h1>Your service,<br />in words <br /><em>employers understand.</em></h1>
            <p>Turn military experience into resume and interview language civilian employers actually recognize.</p>
            <div className="actions">
              <Link className="btn btn-primary btn-lg" href="/translate">Translate my experience <Icon name="arrow" /></Link>
              <Link className="btn btn-glass btn-lg" href="/jobs">Browse live jobs</Link>
            </div>
          </div>
          <HeroCard />
        </div>
      </section>

      <div className="proof">
        <ul className="wrap">
          <li><b>5</b><span>specialties covered</span></li>
          <li><b>3</b><span>tools in one place</span></li>
          <li><b>0</b><span>accounts or sign-ups</span></li>
          <li><b><Icon name="lock" size={26} /></b><span>answers stay on your device</span></li>
        </ul>
      </div>

      <section className="wrap section">
        <header className="section-head reveal">
          <span className="eyebrow">How it works</span>
          <h2>From jargon to job-ready in three moves</h2>
        </header>
        <ol className="steps">
          {STEPS.map(([n, title, text]) => (
            <li key={n} className="reveal">
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section">
        <header className="section-head reveal">
          <span className="eyebrow">The toolkit</span>
          <h2>Everything between your DD-214 and the interview</h2>
        </header>
        <div className="bento">
          <Link href="/translate" className="tile tile-wide tile-dark reveal">
            <div>
              <h3>Translator</h3>
              <p>Editable resume lines you can copy, download or print.</p>
            </div>
            <div className="mock" aria-hidden="true">
              <div className="mock-line"><Icon name="check" size={15} /> Led a 4-person team and held every member accountable for results.</div>
              <div className="mock-line"><Icon name="check" size={15} /> Maintained accountability through inspections and inventory control.</div>
              <div className="mock-line"><Icon name="check" size={15} /> Trained and mentored junior personnel on procedures and safety.</div>
            </div>
          </Link>
          <Link href="/match" className="tile reveal">
            <h3>Posting match</h3>
            <p>See which skills an ad asks for that you already show.</p>
            <div className="mock mock-center" aria-hidden="true"><Ring value={70} label="Example match" size={120} /></div>
          </Link>
          <Link href="/jobs" className="tile reveal">
            <h3>Live jobs</h3>
            <p>Current remote openings grouped by civilian title.</p>
            <div className="mock mock-bars" aria-hidden="true">
              {[92, 74, 48, 30].map((w) => <span key={w} style={{ width: `${w}%` }} />)}
            </div>
          </Link>
          <Link href="/translate" className="tile reveal">
            <span className="tile-icon"><Icon name="chat" size={24} /></span>
            <h3>Interview practice</h3>
            <p>Situation, task, action and result cards built from your own duties.</p>
          </Link>
          <Link href="/about" className="tile tile-amber reveal">
            <span className="tile-icon"><Icon name="shield" size={24} /></span>
            <h3>Careful by design</h3>
            <p>Classification-safe wording, no accounts, and nothing you type is sold or tracked.</p>
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <header className="section-head reveal">
          <span className="eyebrow">Specialties</span>
          <h2>Start with the job you actually held</h2>
        </header>
        <Specialties />
      </section>

      <section className="wrap section faq">
        <header className="section-head reveal">
          <span className="eyebrow">Questions</span>
          <h2>Straight answers</h2>
        </header>
        <div>
          {FAQ.map(([q, a]) => (
            <details key={q} className="reveal">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <Image src={srcOf('landing')} alt="" fill sizes="100vw" />
        <div className="wrap reveal">
          <h2>Say what you did. Get understood.</h2>
          <p>Your first resume line is a few taps away.</p>
          <Link className="btn btn-primary btn-lg" href="/translate">Start translating <Icon name="arrow" /></Link>
        </div>
      </section>
    </>
  );
}
