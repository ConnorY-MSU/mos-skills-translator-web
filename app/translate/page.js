import PageHero from '@/components/PageHero';
import Translator from '@/components/Translator';

export const metadata = { title: 'Translate' };

export default function Page() {
  return (
    <>
      <PageHero photo="rifle" eyebrow="Step by step" title="Translate your experience" lead="Answer a few questions. Your resume lines build as you go." />
      <div className="wrap page">
        <Translator />
      </div>
    </>
  );
}
