'use client';
import { useState } from 'react';
import Logo from './Logo';
import { SITE } from '@/data/site';

const LINKS = [
  { href: '/#top', label: 'الرئيسية' },
  { href: '/#tonight', label: 'سماء الليلة' },
  { href: '/#lumera-wheel', label: 'عجلة لوميرا' },
  { href: '/game', label: 'اللعبة' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-in">
        <a href="/" className="logo-link" aria-label="لوميرا، الصفحة الرئيسية"><Logo /></a>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <span className="sr">{open ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M4 7h16M4 12h16M4 17h16'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <nav id="nav" aria-label="التنقل الرئيسي" className={open ? 'nav open' : 'nav'}>
          {LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
          <a href={SITE.url} target="_blank" rel="noopener noreferrer">موقع لوميرا</a>
        </nav>
      </div>
    </header>
  );
}
