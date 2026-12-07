import Translator from '@/components/Translator';

export const metadata = { title: 'Translate' };

export default function Page() {
  return (
    <div className="wrap page">
      <span className="eyebrow">Step by step</span>
      <h1>Translate your experience</h1>
      <p className="lead">Answer a few questions. Your resume lines build as you go.</p>
      <Translator />
    </div>
  );
}
