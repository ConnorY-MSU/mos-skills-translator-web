export const metadata = { title: 'About | MOS Skills Translator' };

export default function Page() {
  return (
    <>
      <h1>About</h1>
      <p>Veterans often have real responsibility that never makes it onto a resume in words a hiring manager or applicant tracking system will recognize. This site started as a user experience design project and was then built as a working web app.</p>
      <h2>How it works</h2>
      <ul>
        <li>Resume lines come from written templates filled in with your answers. No AI writes them.</li>
        <li>The posting matcher looks for known skills and their synonyms as whole words.</li>
        <li>Job listings come from the Jobicy public feed through this site&apos;s own cached API route.</li>
      </ul>
      <h2>Privacy</h2>
      <p>There are no accounts. Your answers are stored only in your browser, and pasted job postings are never uploaded.</p>
      <h2>Limits</h2>
      <p>It covers five Marine Corps infantry and special operations specialties. Check every line is true, and follow your own disclosure obligations.</p>
    </>
  );
}
