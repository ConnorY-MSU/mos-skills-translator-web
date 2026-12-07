'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MOS } from '@/lib/data';
import { PHOTO_FOR_MOS, PHOTOS, srcOf } from '@/lib/photos';
import { useAnswers } from '@/lib/useAnswers';
import Icon from './Icon';

// Photo cards that start the translator with the specialty already chosen.
export default function Specialties() {
  const router = useRouter();
  const [answers, update] = useAnswers();

  function start(code) {
    update({ mos: code, duties: answers.duties.filter((d) => d !== 'special') });
    router.push('/translate');
  }

  return (
    <div className="spec-grid">
      {MOS.map((m) => {
        const key = PHOTO_FOR_MOS[m.code];
        return (
          <button key={m.code} type="button" className="spec reveal" onClick={() => start(m.code)}>
            <Image src={srcOf(key)} alt={PHOTOS[key].alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 380px" />
            <span className="spec-body">
              <span className="spec-code">{m.code}</span>
              <span className="spec-name">{m.name}</span>
              <span className="spec-skill">{m.special.label}</span>
              <span className="spec-go">Translate this <Icon name="arrow" size={16} /></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
