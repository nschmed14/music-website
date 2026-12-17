/**
 * @file Background.jsx
 * @description Persistent full-screen backdrop shared by every page: the page's
 * photo (cross-faded on navigation, slowly drifting), a vignette, a warm light
 * that follows the cursor, and drifting embers.
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Embers from './Embers';

// image: base name in /assets (home -> home.webp / home.jpg)
const BACKGROUNDS = {
  '/': {
    image: 'home',
    position: '78% center',
    // Compact layouts: darken top (signature) and bottom (buttons). Desktop: darken the left, where the signature sits.
    overlay:
      'bg-gradient-to-b from-ink/75 via-ink/30 to-ink/80 desk:bg-gradient-to-r desk:from-ink/70 desk:via-ink/25 desk:to-transparent',
  },
  '/bio': { image: 'bio', position: '66.67% center', overlay: 'bg-ink/50' },
  '/media': { image: 'media', position: 'left center', overlay: 'bg-ink/55' },
  '/contact': { image: 'contact', position: '33% center', overlay: 'bg-ink/35' },
};
const FALLBACK = { image: 'media', position: 'center', overlay: 'bg-ink/70' };

/** Soft warm light under the cursor (mouse / trackpad only). */
function CursorLight() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return undefined;
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
      el.style.opacity = '1';
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => (el.style.opacity = '0');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-700"
      style={{
        background:
          'radial-gradient(520px circle at var(--x, 50%) var(--y, 50%), rgb(246 210 130 / 0.10), rgb(246 210 130 / 0.03) 40%, transparent 70%)',
      }}
    />
  );
}

export default function Background() {
  const { pathname } = useLocation();
  const bg = BACKGROUNDS[pathname] || FALLBACK;

  return (
    // lvh keeps the image from rescaling when mobile browser toolbars show/hide
    <div className="fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden bg-ink" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={bg.image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        >
          <picture>
            <source srcSet={`/assets/${bg.image}.webp`} type="image/webp" />
            <img
              src={`/assets/${bg.image}.jpg`}
              alt=""
              className="h-full w-full animate-slow-zoom object-cover"
              style={{ objectPosition: bg.position }}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className={`absolute inset-0 ${bg.overlay}`} />
        </motion.div>
      </AnimatePresence>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(10_8_6/0.85)_100%)]" />
      <CursorLight />
      <Embers />
    </div>
  );
}
