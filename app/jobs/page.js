import JobsBoard from '@/components/JobsBoard';
import PageHero from '@/components/PageHero';
import { TITLES } from '@/lib/data';

export const metadata = { title: 'Live jobs' };

export default async function Page({ searchParams }) {
  const { category } = await searchParams;
  // only accept a title this site actually knows
  const initial = TITLES.some((t) => t.title === category) ? category : '';
  return (
    <>
      <PageHero photo="landing" eyebrow="Updated through the day" title="Live remote jobs" lead="Current openings, grouped by the civilian titles your experience maps to." />
      <div className="wrap page">
        <JobsBoard initialCategory={initial} />
      </div>
    </>
  );
}
