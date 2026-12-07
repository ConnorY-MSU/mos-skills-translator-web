'use client';
import { useState } from 'react';
import { EQUIPMENT_VALUES, MOS, RANKS } from '@/lib/data';
import {
  buildBullets, buildStories, clampTeam, dutiesFor, keywordsOf, rankTitles, MAX_TEAM, MIN_TEAM,
} from '@/lib/translate';
import { EMPTY, useAnswers } from '@/lib/useAnswers';
import Icon from './Icon';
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
    window.scrollTo({ top: 0 });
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

  function toDuties() {
    if (bullets.length) go(2);
    else setError('Pick at least one duty so we have something to translate.');
  }

  function startOver() {
    update(EMPTY);
    go(0);
  }

  return (
    <>
      <ol className="stepper" aria-label="Progress">
        {STEPS.map((name, i) => (
          <li key={name} className={`${i <= step ? 'reached' : ''} ${i < step ? 'complete' : ''}`} aria-current={i === step ? 'step' : undefined}>
            <span className="dot">{i < step ? <Icon name="check" /> : i + 1}</span>
            {name}
          </li>
        ))}
      </ol>

      {step === 3 ? (
        <Results
          key={JSON.stringify(answers)}
          bullets={bullets}
          titles={rankTitles(keywords)}
          stories={buildStories(answers)}
          keywords={keywords}
          onEdit={() => go(1)}
          onRestart={startOver}
        />
      ) : (
        <div className="split">
          <section className="panel">
            {step === 0 && (
              <>
                <h2>What was your specialty?</h2>
                <div className="options">
                  {MOS.map((m) => (
                    <button key={m.code} type="button" className="option" aria-pressed={answers.mos === m.code} onClick={() => chooseMos(m.code)}>
                      <b>{m.code}</b>
                      <strong>{m.name}</strong>
                      <span>{m.unit}</span>
                    </button>
                  ))}
                </div>
                <h3>Your rank</h3>
                <Chips options={RANKS.map((r) => ({ id: r, label: r }))} isOn={(id) => answers.rank === id} onPick={(id) => update({ rank: id })} />
                <div className="actions">
                  <button type="button" className="btn btn-primary" disabled={!answers.mos} onClick={() => go(1)}>Next: duties <Icon name="arrow" /></button>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h2>What did you do?</h2>
                <p className="muted">Choose everything that applies. You can edit the wording later.</p>
                <Chips options={dutiesFor(answers.mos)} isOn={(id) => answers.duties.includes(id)} onPick={toggleDuty} showCheck />
                <h3 id="team-label">People you led or trained</h3>
                <div className="counter">
                  <button type="button" aria-label="One fewer person" onClick={() => update({ teamSize: clampTeam(Number(answers.teamSize) - 1) })}>&minus;</button>
                  <input
                    type="number" inputMode="numeric" min={MIN_TEAM} max={MAX_TEAM} aria-labelledby="team-label"
                    value={answers.teamSize}
                    onChange={(e) => update({ teamSize: e.target.value })}
                    onBlur={(e) => update({ teamSize: clampTeam(e.target.value) })}
                  />
                  <button type="button" aria-label="One more person" onClick={() => update({ teamSize: clampTeam(Number(answers.teamSize) + 1) })}>+</button>
                </div>
                <h3>Equipment you were responsible for</h3>
                <Chips options={EQUIPMENT_VALUES} isOn={(id) => answers.equipment === id} onPick={(id) => update({ equipment: id })} />
                {error && <p className="error" role="alert">{error}</p>}
                <div className="actions">
                  <button type="button" className="btn" onClick={() => go(0)}><Icon name="back" /> Back</button>
                  <button type="button" className="btn btn-primary" onClick={toDuties}>Next: wording <Icon name="arrow" /></button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2>How careful should the wording be?</h2>
                <label className="toggle">
                  <input type="checkbox" checked={answers.safe} onChange={(e) => update({ safe: e.target.checked })} />
                  <span>
                    <strong>Use classification-safe language</strong>
                    <span>Leaves out unit types and operational detail. You are still responsible for what you disclose.</span>
                  </span>
                </label>
                <div className="actions">
                  <button type="button" className="btn" onClick={() => go(1)}><Icon name="back" /> Back</button>
                  <button type="button" className="btn btn-primary" onClick={() => go(3)}>Translate <Icon name="arrow" /></button>
                </div>
              </>
            )}
          </section>

          <aside className="preview" aria-label="Live preview">
            <span className="eyebrow">Live preview</span>
            {bullets.length === 0 ? (
              <p className="muted">{answers.mos ? 'Pick a duty and your first resume line appears here.' : 'Choose a specialty to begin.'}</p>
            ) : (
              <>
                <ul>{bullets.map((b) => <li key={b.id}>{b.text}</li>)}</ul>
                <p className="muted">{keywords.length} keywords so far</p>
                <ul className="tags">{keywords.slice(0, 6).map((k) => <li key={k}>{k}</li>)}</ul>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

function Chips({ options, isOn, onPick, showCheck = false }) {
  return (
    <div className="chips">
      {options.map((o) => (
        <button key={o.id} type="button" className="chip" aria-pressed={isOn(o.id)} onClick={() => onPick(o.id)}>
          {showCheck && isOn(o.id) && <Icon name="check" size={16} />}
          {o.label}
        </button>
      ))}
    </div>
  );
}
