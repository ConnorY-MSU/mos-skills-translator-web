import Image from 'next/image';
import Link from 'next/link';
import Demo from '@/components/Demo';
import Icon from '@/components/Icon';
import { MOS } from '@/lib/data';

const STEPS = [
  ['translate', 'Translate', 'Tap your specialty and duties. Get resume lines you can edit, with a plain reason for each one.', '/translate'],
  ['target', 'Match', 'Paste a job posting and see which of its skills you already show and which are missing.', '/match'],
  ['search', 'Search', 'Browse current openings grouped by the civilian titles that fit your experience.', '/jobs'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Built for Marine infantry and special operations</span>
            <h1>Say what you did.<br /><em>Get understood.</em></h1>
            <p className="lead">Hiring managers often do not know what a fire team leader does. This tool turns your service into language they recognize, in about two minutes.</p>
            <div className="actions">
              <Link className="btn btn-primary btn-lg" href="/translate">Translate my experience <Icon name="arrow" /></Link>
              <Link className="btn btn-ghost btn-lg" href="/jobs">Browse live jobs</Link>
            </div>
            <ul className="assurances">
              <li><Icon name="check" /> Free, no account</li>
              <li><Icon name="check" /> Answers stay in your browser</li>
              <li><Icon name="check" /> Designed by a veteran</li>
            </ul>
          </div>
          <figure className="hero-photo">
            <Image src="/brief.jpg" alt="A Marine gunnery sergeant reads a safety brief to his team on a machine gun range" width={800} height={1200} priority sizes="(max-width: 860px) 100vw, 420px" />
            <figcaption>U.S. Marine Corps photo, 3d Marine Division, via DVIDS</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap section">
        <h2>From jargon to job-ready</h2>
        <p className="sub">Pick an example. The line on the right comes from the same engine you will use.</p>
        <Demo />
      </section>

      <section className="wrap section">
        <h2>Three tools, one goal</h2>
        <div className="grid-3">
          {STEPS.map(([icon, title, text, href]) => (
            <Link key={title} href={href} className="card feature">
              <span className="feature-icon"><Icon name={icon} size={22} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="more">Open <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap band-grid">
          <figure>
            <Image src="/group.jpg" alt="Marines, Sailors and Philippine Airmen pose together after a pick-up basketball game" width={1000} height={667} sizes="(max-width: 860px) 100vw, 520px" />
            <figcaption>U.S. Marine Corps photo by Sgt. Jacqueline C. Parsons, via DVIDS</figcaption>
          </figure>
          <div>
            <h2>Built around real specialties</h2>
            <p>Each specialty adds its own line for the skill civilians rarely hear about.</p>
            <ul className="mos-list">
              {MOS.map((m) => <li key={m.code}><strong>{m.code}</strong> {m.name}</li>)}
            </ul>
            <Link className="btn btn-primary" href="/translate">Start now <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
