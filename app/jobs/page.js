import JobsBoard from '@/components/JobsBoard';
import { TITLES } from '@/lib/data';

export const metadata = { title: 'Live jobs | MOS Skills Translator' };

export default async function Page({ searchParams }) {
  const { category } = await searchParams;
  // only accept a title this site actually knows
  const initial = TITLES.some((t) => t.title === category) ? category : '';
  return (
    <>
      <h1>Live remote jobs</h1>
      <JobsBoard initialCategory={initial} />
    </>
  );
}
