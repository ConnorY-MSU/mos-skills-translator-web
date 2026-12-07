'use client';
import { useState } from 'react';
import { MOS } from '@/lib/data';
import { buildBullets } from '@/lib/translate';

// Home page example. The civilian line is produced by the same function the
// translator uses, so the demo can never drift from the real output.
const EXAMPLES = [
  { code: '0311', said: 'I was a team leader in a rifle squad.', duty: 'lead' },
  { code: '0331', said: 'I was responsible for the guns and all our serialized gear.', duty: 'equip' },
  { code: '0372', said: 'We planned and ran missions as a small team.', duty: 'special' },
];

export default function Demo() {
  const [index, setIndex] = useState(0);
  const example = EXAMPLES[index];
  const [line] = buildBullets({ mos: example.code, duties: [example.duty], teamSize: 4, equipment: 'mid', safe: false });

  return (
    <div className="demo">
      <div className="demo-tabs" role="group" aria-label="Choose an example">
        {EXAMPLES.map((e, i) => (
          <button key={e.code} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {e.code} {MOS.find((m) => m.code === e.code).name}
          </button>
        ))}
      </div>
      <div className="demo-body" aria-live="polite">
        <div className="demo-col before">
          <span className="eyebrow">What you say</span>
          <p>&ldquo;{example.said}&rdquo;</p>
        </div>
        <div className="demo-col after">
          <span className="eyebrow">What employers read</span>
          <p>{line.text}</p>
          <ul className="tags">{line.keywords.map((k) => <li key={k}>{k}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
