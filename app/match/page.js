import PageHero from '@/components/PageHero';
import Matcher from '@/components/Matcher';

export const metadata = { title: 'Match a posting' };

export default function Page() {
  return (
    <>
      <PageHero photo="mortar" eyebrow="Check your fit" title="Match a job posting" lead="See which of the skills a posting asks for you already show." />
      <div className="wrap page">
        <Matcher />
      </div>
    </>
  );
}
