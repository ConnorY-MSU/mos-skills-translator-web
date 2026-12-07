'use client';
import { useState } from 'react';
import Link from 'next/link';
import { EQUIPMENT_VALUES, MOS, RANKS } from '@/lib/data';
import {
  buildBullets, buildStories, clampTeam, dutiesFor, keywordsOf, rankTitles, MAX_TEAM, MIN_TEAM,
} from '@/lib/translate';
import { EMPTY, useAnswers } from '@/lib/useAnswers';
import Results from './Results';

const STEPS = ['Specialty', 'Duties', 'Wording', 'Results'];

export default function Translator() {
  const [answers, update] = useAnswers();
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');

  const bullets = buildBullets(answers);
  const keywords = keywordsOf(bullets);

  function go(next) {
    setError('');
    setStep(next);
  }

  function chooseMos(code) {
    // the specialty's own duty means something different for each MOS
    update({ mos: code, duties: answers.duties.filter((d) => d !== 'special') });
  }

  function toggleDuty(id) {
    const has = answers.duties.includes(id);
    update({ duties: has ? answers.duties.filter((d) => d !== id) : [...answers.duties, id] });
    setError('');
  }

  function startOver() {
    update(EMPTY);
    go(0);
  }

  return (
    <div>
      <ol className="steps" aria-label="Progress">
        {STEPS.map((name, i) => (
          <li key={name} className={i <= step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>
            {i + 1}. {name}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <section>
          <h2>What was your specialty?</h2>
          <div className="cards">
            {MOS.map((m) => (
              <button key={m.code} type="button" className="card option" aria-pressed={answers.mos === m.code} onClick={() => chooseMos(m.code)}>
                <strong>{m.code} {m.name}</strong>
                <span>{m.unit}</span>
              </button>
            ))}
          </div>
          <h3>Rank</h3>
          <Chips options={RANKS.map((r) => ({ id: r, label: r }))} isOn={(id) => answers.rank === id} onPick={(id) => update({ rank: id })} />
          <div className="actions">
            <button type="button" className="primary" disabled={!answers.mos} onClick={() => go(1)}>Next</button>
          </div>
        </section>
      )}

      {step === 1 && (
        <section>
          <h2>What did you do?</h2>
          <Chips options={dutiesFor(answers.mos)} isOn={(id) => answers.duties.includes(id)} onPick={toggleDuty} />
          <h3><label htmlFor="team">People you led or trained</label></h3>
          <input
            id="team" type="number" inputMode="numeric" min={MIN_TEAM} max={MAX_TEAM}
            value={answers.teamSize}
            onChange={(e) => update({ teamSize: e.target.value })}
            onBlur={(e) => update({ teamSize: clampTeam(e.target.value) })}
          />
          <h3>Value of equipment you were responsible for</h3>
          <Chips options={EQUIPMENT_VALUES} isOn={(id) => answers.equipment === id} onPick={(id) => update({ equipment: id })} />
          {error && <p className="error" role="alert">{error}</p>}
          <div className="actions">
            <button type="button" onClick={() => go(0)}>Back</button>
            <button type="button" className="primary" onClick={() => (bullets.length ? go(2) : setError('Pick at least one duty so we have something to translate.'))}>Next</button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section>
          <h2>How careful should the wording be?</h2>
          <label className="card toggle">
            <input type="checkbox" checked={answers.safe} onChange={(e) => update({ safe: e.target.checked })} />
            <span>
              <strong>Use classification-safe language</strong>
              <span>Leaves out unit types and operational detail. You are still responsible for what you disclose.</span>
            </span>
          </label>
          <div className="actions">
            <button type="button" onClick={() => go(1)}>Back</button>
            <button type="button" className="primary" onClick={() => go(3)}>Translate</button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section>
          <Results key={JSON.stringify(answers)} bullets={bullets} titles={rankTitles(keywords)} stories={buildStories(answers)} keywords={keywords} />
          <div className="actions no-print">
            <button type="button" onClick={() => go(1)}>Edit answers</button>
            <button type="button" onClick={startOver}>Start over</button>
            <Link className="button primary" href="/match">Check against a job posting</Link>
          </div>
        </section>
      )}
    </div>
  );
}

function Chips({ options, isOn, onPick }) {
  return (
    <div className="chips">
      {options.map((o) => (
        <button key={o.id} type="button" className="chip" aria-pressed={isOn(o.id)} onClick={() => onPick(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
