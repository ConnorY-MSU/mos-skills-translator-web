import PageHero from '@/components/PageHero';

export const metadata = { title: 'About' };

export default function Page() {
  return (
    <>
    <PageHero photo="recon" eyebrow="About" title="Why this exists" lead="Built for the gap between what veterans did and what employers hear." />
    <div className="wrap page narrow">
      <p className="lead">Veterans often carry real responsibility that never reaches their resume in words a hiring manager or applicant tracking system will recognize.</p>
      <p>This site began as a user experience design project, informed by interviews with Marine veterans, and was then built as a working web app.</p>
      <h2>How it works</h2>
      <div className="grid-3">
        <div className="card"><h3>Templates, not guesswork</h3><p>Resume lines are written templates filled in with your answers. No AI writes them.</p></div>
        <div className="card"><h3>Whole-word matching</h3><p>The posting matcher looks for known skills and their synonyms, and shows exactly what it found.</p></div>
        <div className="card"><h3>Live listings</h3><p>Jobs come from the Jobicy public feed through this site&apos;s own cached API route.</p></div>
      </div>
      <h2>Privacy</h2>
      <p>There are no accounts and no analytics. Your answers are saved only in your own browser, and job postings you paste are never uploaded.</p>
      <h2>Limits</h2>
      <p>It covers five Marine Corps infantry and special operations specialties. Check that every line is true, and follow your own disclosure obligations.</p>
    </div>
    </>
  );
}
