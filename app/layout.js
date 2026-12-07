import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'MOS Skills Translator',
  description: 'Turn military experience into resume and interview language civilian employers recognize.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <Link href="/" className="brand">MOS Skills Translator</Link>
          <nav aria-label="Main">
            <Link href="/translate">Translate</Link>
            <Link href="/match">Match a posting</Link>
            <Link href="/jobs">Live jobs</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>A student project by Connor Yetter. Not affiliated with the U.S. Marine Corps or Department of Defense.</footer>
      </body>
    </html>
  );
}
