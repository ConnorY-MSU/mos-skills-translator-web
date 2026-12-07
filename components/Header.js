'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from './Icon';

const LINKS = [['/translate', 'Translate'], ['/match', 'Match'], ['/jobs', 'Jobs'], ['/about', 'About']];

export function Mark() {
  // three chevrons, a nod to rank insignia
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#f2b134" />
      <path d="M8 13l8-5 8 5M8 19l8-5 8 5M8 25l8-5 8 5" fill="none" stroke="#0a1224" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openAt, setOpenAt] = useState(null); // the page the mobile menu was opened on
  const open = openAt === path; // so navigating closes it

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled || open ? 'solid' : ''}`}>
      <div className="wrap">
        <Link href="/" className="brand" onClick={() => setOpenAt(null)}>
          <Mark />
          <span>MOS Skills Translator</span>
        </Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="main-nav" aria-label="Menu" onClick={() => setOpenAt(open ? null : path)}>
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? 'open' : ''}>
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpenAt(null)}>{label}</Link>
          ))}
          <Link href="/translate" className="btn btn-primary btn-sm cta" onClick={() => setOpenAt(null)}>Get started</Link>
        </nav>
      </div>
    </header>
  );
}
