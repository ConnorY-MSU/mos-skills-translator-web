import Link from 'next/link';
import { Inter, Space_Grotesk } from 'next/font/google';
import Header, { Mark } from '@/components/Header';
import './globals.css';

const body = Inter({ subsets: ['latin'], variable: '--font-body' });
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });

export const metadata = {
  title: { default: 'MOS Skills Translator', template: '%s | MOS Skills Translator' },
  description: 'Turn military experience into resume and interview language civilian employers recognize.',
};

export const viewport = { themeColor: '#0a1224' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div>
              <div className="brand"><Mark /><span>MOS Skills Translator</span></div>
              <p>Say what you did. Get understood.</p>
            </div>
            <nav aria-label="Tools">
              <strong>Tools</strong>
              <Link href="/translate">Translate</Link>
              <Link href="/match">Match a posting</Link>
              <Link href="/jobs">Live jobs</Link>
            </nav>
            <nav aria-label="Project">
              <strong>Project</strong>
              <Link href="/about">About and privacy</Link>
              <Link href="/credits">Photo credits</Link>
            </nav>
            <p className="fine">
              A student project by Connor Yetter. Not affiliated with the U.S. Marine Corps or the Department of Defense.
              The appearance of U.S. Department of Defense visual information does not imply or constitute endorsement.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
