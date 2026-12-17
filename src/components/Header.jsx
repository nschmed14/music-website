/**
 * @file Header.jsx
 * @description Fixed site header: name, desktop nav with sliding gold underline, mobile slide-out menu
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useHomeLinkClick from './useHomeLinkClick';

const NAV_LINKS = [
  { path: '/', name: 'Home' },
  { path: '/bio', name: 'Bio' },
  { path: '/media', name: 'Media' },
  { path: '/contact', name: 'Contact' },
];

const DESKTOP_QUERY = '(min-width: 1024px) and (orientation: landscape)';

function MenuButton({ open, onClick }) {
  const bar = 'absolute left-0 h-px w-6 bg-gold-light transition-all duration-300 ease-out';
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative -ml-2 flex h-11 w-11 items-center justify-center desk:hidden"
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls="mobile-menu"
    >
      <span className="relative block h-5 w-6">
        <span className={`${bar} top-0 ${open ? 'translate-y-[9px] rotate-45' : ''}`} />
        <span className={`${bar} top-[9px] ${open ? 'scale-x-0 opacity-0' : ''}`} />
        <span className={`${bar} bottom-0 ${open ? '-translate-y-[9px] -rotate-45' : ''}`} />
      </span>
    </button>
  );
}

function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 top-20 z-40 bg-ink/60 backdrop-blur-sm desk:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.nav
            key="panel"
            id="mobile-menu"
            aria-label="Main"
            className="fixed left-0 top-20 z-50 w-[300px] max-w-[85vw] overflow-hidden border-b border-r border-gold/25 bg-ink-900/95 shadow-[0_30px_60px_-10px_rgb(0_0_0/0.9)] backdrop-blur-md desk:hidden"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {NAV_LINKS.map((link, i) => (
              <NavLink
                key={link.path}
                to={link.path}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between border-l-2 px-8 py-5 font-ringbearer text-lg tracking-wider transition-colors ${
                    i !== NAV_LINKS.length - 1 ? 'border-b border-b-gold/10' : ''
                  } ${
                    isActive
                      ? 'border-l-gold bg-gradient-to-r from-gold/15 to-transparent text-gold-bright'
                      : 'border-l-transparent text-parchment/80 hover:bg-gold/5 hover:text-gold-light'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    <svg
                      className={`h-3 w-3 text-gold transition-all duration-300 ${isActive ? 'opacity-100' : '-translate-x-2 opacity-0'}`}
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                    >
                      <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="currentColor" />
                    </svg>
                  </>
                )}
              </NavLink>
            ))}
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const onLogoClick = useHomeLinkClick();

  // Close the menu on navigation
  useEffect(() => setMenuOpen(false), [pathname]);

  // Close the menu if the layout switches to desktop (rotate / resize)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => e.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // While open: Escape closes, page behind doesn't scroll
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-20 bg-gradient-to-b from-ink/90 to-ink/60 backdrop-blur-md desk:h-24">
        {/* Gold hairline along the bottom edge */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
        <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center px-4 desk:px-8">
          {/* Left: hamburger (compact) or nav (desktop) */}
          <div className="flex items-center desk:pl-2">
            <MenuButton open={menuOpen} onClick={() => setMenuOpen((o) => !o)} />

            <nav aria-label="Main" className="hidden items-center gap-5 desk:flex xl:gap-7 2xl:gap-10">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end
                  className={({ isActive }) =>
                    `relative whitespace-nowrap px-1 pb-3 pt-1 font-ringbearer text-base tracking-[0.1em] transition-colors duration-300 xl:text-lg 2xl:text-xl ${
                      isActive ? 'glow-text text-gold-bright' : 'text-parchment/75 hover:text-gold-light'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-0 bottom-0 flex items-center"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        >
                          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
                          <span className="mx-1 h-1.5 w-1.5 rotate-45 bg-gold-bright shadow-[0_0_8px_rgb(246_220_143/0.8)]" />
                          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
                        </motion.span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Center: name */}
          <Link
            to="/"
            onClick={onLogoClick}
            className="gold-text whitespace-nowrap font-ringbearer text-[1.6rem] tracking-[0.06em] drop-shadow-[0_0_14px_rgb(246_220_143/0.25)] transition-[filter] duration-300 hover:drop-shadow-[0_0_18px_rgb(246_220_143/0.55)] sm:text-3xl desk:text-[clamp(2rem,2.3vw,2.6rem)]"
          >
            Noah Schmedding
          </Link>

          {/* Right: spacer keeps the name centered */}
          <div />
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
