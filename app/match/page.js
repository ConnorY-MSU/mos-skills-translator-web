import Matcher from '@/components/Matcher';

export const metadata = { title: 'Match a posting' };

export default function Page() {
  return (
    <div className="wrap page">
      <span className="eyebrow">Check your fit</span>
      <h1>Match a job posting</h1>
      <p className="lead">See which of the skills a posting asks for you already show.</p>
      <Matcher />
    </div>
  );
}
