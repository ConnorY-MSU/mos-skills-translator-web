import JobsBoard from '@/components/JobsBoard';
import { TITLES } from '@/lib/data';

export const metadata = { title: 'Live jobs' };

export default async function Page({ searchParams }) {
  const { category } = await searchParams;
  // only accept a title this site actually knows
  const initial = TITLES.some((t) => t.title === category) ? category : '';
  return (
    <div className="wrap page">
      <span className="eyebrow">Updated through the day</span>
      <h1>Live remote jobs</h1>
      <p className="lead">Current openings, grouped by the civilian titles your experience maps to.</p>
      <JobsBoard initialCategory={initial} />
    </div>
  );
}
