/**
 * @file Signature.jsx
 * @description Animated "written" signature in gold.
 *
 * The signature image is revealed through an SVG mask made of strokes that trace
 * the handwriting; animating stroke-dashoffset draws it on. The revealed ink is
 * then used as a second mask over a gold gradient, so the signature is written
 * in gold. When it finishes, a band of light passes over it and it settles into
 * a soft glow. No runtime library and no per-frame JS.
 *
 * Children are rendered after the signature and can use the `after-signature`
 * class to fade in once it's written (delay with the --delay CSS variable).
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { useEffect, useState } from 'react';
import SIGNATURE_PATHS from './signaturePaths';

// ?v= busts browser caches when the image changes (bump it if you edit the file)
const SRC = '/assets/signature.png?v=2';
const WIDTH = 1287;
const HEIGHT = 645;
const SHINE_WIDTH = 420;
const DONE_AFTER_MS = 4900; // drawing (3.4s) + shine (1.6s)

export default function Signature({ className = '', svgClassName = '', children }) {
  const [play, setPlay] = useState(false);
  const [done, setDone] = useState(false);

  // Start drawing only once the image is decoded, so the whole animation is visible.
  useEffect(() => {
    let cancelled = false;
    let timer;
    const img = new Image();
    img.src = SRC;
    const start = () => {
      if (cancelled) return;
      setPlay(true);
      timer = setTimeout(() => setDone(true), DONE_AFTER_MS);
    };
    (img.decode ? img.decode() : Promise.resolve()).then(start, start);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`${play ? 'signature-play' : ''} ${done ? 'signature-done' : ''} ${className}`}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className={`block h-auto max-w-full overflow-visible ${svgClassName}`}
        role="img"
        aria-label="Noah Schmedding"
      >
        <defs>
          <mask id="signature-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
            <g fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
              {SIGNATURE_PATHS.map(({ d, length }) => (
                <path key={length} d={d} className="signature-stroke" style={{ '--len': length }} />
              ))}
              {/* Dot on the "i" in Schmedding, tapped on after the rest of the signature */}
              <path
                d="M1110 178.5 L1119 175.5"
                strokeWidth="15"
                className="signature-stroke signature-dot"
                style={{ '--len': 10 }}
              />
            </g>
          </mask>
          {/* The written part of the signature (white ink, revealed so far) */}
          <mask id="signature-ink" maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
            <image href={SRC} width={WIDTH} height={HEIGHT} mask="url(#signature-reveal)" />
          </mask>
          <linearGradient id="signature-gold" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#fff3cf" />
            <stop offset="0.4" stopColor="#ecd7a0" />
            <stop offset="0.75" stopColor="#d4b066" />
            <stop offset="1" stopColor="#a8873f" />
          </linearGradient>
          <linearGradient id="signature-shine-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="signature-glow">
          <g mask="url(#signature-ink)">
            <rect width={WIDTH} height={HEIGHT} fill="url(#signature-gold)" />
            <rect
              className="signature-shine"
              x={-SHINE_WIDTH}
              width={SHINE_WIDTH}
              height={HEIGHT}
              fill="url(#signature-shine-fill)"
              style={{ '--travel': `${WIDTH + SHINE_WIDTH}px` }}
            />
          </g>
        </g>
      </svg>
      {children}
    </div>
  );
}
