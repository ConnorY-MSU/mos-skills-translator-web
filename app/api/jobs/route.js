// GET /api/jobs: a small server-side proxy for the public job feed. The result
// is cached, so visitors do not each send a request to Jobicy.
import { categorize, FEED_URL, normalize, SIX_HOURS } from '@/lib/jobs';

export async function GET() {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: SIX_HOURS },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`feed answered ${res.status}`);
    const jobs = categorize(normalize(await res.json()));
    return Response.json({ jobs });
  } catch (error) {
    console.error('job feed failed:', error.message);
    return Response.json({ error: 'The job feed is unavailable right now.' }, { status: 502 });
  }
}
