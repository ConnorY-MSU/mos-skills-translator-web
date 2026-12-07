'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  ['/translate', 'Translate'],
  ['/match', 'Match'],
  ['/jobs', 'Jobs'],
  ['/about', 'About'],
];

export function Mark() {
  // three chevrons, a nod to rank insignia
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#f2b134" />
      <path d="M8 13l8-5 8 5M8 19l8-5 8 5M8 25l8-5 8 5" fill="none" stroke="#0f1b33" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          <Mark />
          <span>MOS Skills Translator</span>
        </Link>
        <nav aria-label="Main">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
