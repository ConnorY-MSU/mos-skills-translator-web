'use client';
import { useEffect, useState } from 'react';
import { MOS } from '@/lib/data';
import { buildBullets } from '@/lib/translate';

// The floating example in the hero. The civilian lines come from the same
// function the translator uses.
const EXAMPLES = [
  { code: '0311', said: 'Team leader, rifle squad', duty: 'lead' },
  { code: '0331', said: 'Accountable for the guns and serialized gear', duty: 'equip' },
  { code: '0372', said: 'Planned and ran missions as a small team', duty: 'special' },
];

export default function HeroCard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % EXAMPLES.length), 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const example = EXAMPLES[index];
  const [line] = buildBullets({ mos: example.code, duties: [example.duty], teamSize: 4, equipment: 'mid', safe: false });
  const name = MOS.find((m) => m.code === example.code).name;

  return (
    <div className="hero-card" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="hero-card-top">
        <span className="pill">{example.code} {name}</span>
        <span className="live">Example</span>
      </div>
      <div key={index} className="swap">
        <span className="label">You say</span>
        <p className="said">{example.said}</p>
        <span className="label accent">Employers read</span>
        <p className="read">{line.text}</p>
        <ul className="tags">{line.keywords.map((k) => <li key={k}>{k}</li>)}</ul>
      </div>
      <div className="dots" role="group" aria-label="Choose an example">
        {EXAMPLES.map((e, i) => (
          <button key={e.code} type="button" aria-label={`Example ${i + 1}`} aria-pressed={i === index} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}
