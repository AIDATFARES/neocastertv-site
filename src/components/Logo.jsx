'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * NeocasterTV mark: a dark N with a sand signal dot on a coral disc.
 * Same drawing as public/brand/neocaster-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="nc-logo__mark">
      <circle cx="32" cy="32" r="32" fill="#ff7b61" />
      <path d="M21 46V20l22 25V22" fill="none" stroke="#0d251e" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="48" cy="15" r="4.2" fill="#f1d49b" />
    </svg>
  );
}

/** NeocasterTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="nc-logo" aria-label="NeocasterTV, home" onClick={onClick}>
      <LogoMark />
      <span className="nc-logo__text">
        <span className="nc-logo__name">Neocaster</span>
        <span className="nc-logo__sub">TV</span>
      </span>
    </Link>
  );
}
