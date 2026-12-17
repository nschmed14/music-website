/**
 * @file Footer.jsx
 * @description Site footer: social links, signature credit, copyright
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { Link } from 'react-router-dom';
import useHomeLinkClick from './useHomeLinkClick';

const SOCIAL_LINKS = [
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@nschmed14',
    icon: (
      <>
        <path
          fill="currentColor"
          d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V7.159a4.831 4.831 0 0 1-1.003-.079 4.785 4.785 0 0 1-1.246-.394z"
        />
      </>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@NoahSchmedding',
    icon: (
      <>
        <path
          fill="currentColor"
          d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418z"
        />
        <path className="fill-ink" d="M9.546 8.803v6.394l5.454-3.197z" />
      </>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/noah_schmedding',
    icon: (
      <>
        <path
          fill="currentColor"
          d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"
        />
        <path
          className="fill-ink"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 7.982a4.018 4.018 0 1 0 0 8.036 4.018 4.018 0 0 0 0-8.036zm0 6.627a2.61 2.61 0 1 1 0-5.218 2.61 2.61 0 0 1 0 5.218z"
        />
        <circle cx="17.25" cy="6.75" r="1" className="fill-ink" />
      </>
    ),
  },
];

export default function Footer() {
  const onSignatureClick = useHomeLinkClick();

  return (
    <footer className="relative w-full bg-ink/95 px-6 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="flex flex-col items-center gap-5 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6">
        <ul className="flex items-center gap-6 md:justify-self-start">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="block text-parchment-muted transition duration-300 hover:-translate-y-0.5 hover:text-gold-light hover:drop-shadow-[0_0_10px_rgb(246_220_143/0.6)] active:scale-95"
              >
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <Link
          to="/"
          onClick={onSignatureClick}
          className="group flex items-center gap-2"
          aria-label="Home"
        >
          <span className="font-ringbearer text-sm tracking-wider text-parchment-muted">Website by</span>
          {/* The signature image, tinted gold through a CSS mask */}
          <span
            className="block h-12 w-24 bg-gradient-to-b from-gold-light to-gold-dim transition duration-300 [mask:url('/assets/signature.png?v=2')_center/contain_no-repeat] group-hover:from-gold-bright group-hover:to-gold group-hover:drop-shadow-[0_0_8px_rgb(246_220_143/0.6)]"
            aria-hidden="true"
          />
        </Link>

        <p className="text-center text-sm text-parchment-muted/70 md:justify-self-end md:text-right">
          © {new Date().getFullYear()} Noah Schmedding. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
