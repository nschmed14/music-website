/**
 * @file Ornament.jsx
 * @description Gold divider: hairlines fading out from a small diamond
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

/**
 * @param {object} props
 * @param {'center'|'left'} [props.align]  'left' puts the diamond at the start, for left-aligned headings
 */
export default function Ornament({ align = 'center', className = '' }) {
  const left = align === 'left';
  const cx = left ? 8 : 120;
  return (
    <svg viewBox="0 0 240 16" className={`h-auto text-gold ${className}`} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="ornament-fade-r" gradientUnits="userSpaceOnUse" x1={cx} y1="0" x2="240" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ornament-fade-l" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {!left && <line x1="0" y1="8" x2={cx - 12} y2="8" stroke="url(#ornament-fade-l)" strokeWidth="1" />}
      <line x1={cx + 12} y1="8" x2="240" y2="8" stroke="url(#ornament-fade-r)" strokeWidth="1" />
      <path d={`M${cx} 1 L${cx + 7} 8 L${cx} 15 L${cx - 7} 8 Z`} stroke="currentColor" strokeWidth="1" />
      <path d={`M${cx} 5 L${cx + 3} 8 L${cx} 11 L${cx - 3} 8 Z`} fill="currentColor" />
    </svg>
  );
}
