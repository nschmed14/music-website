/**
 * @file PageHeading.jsx
 * @description Gold page title with an ornament beneath it
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import Ornament from './Ornament';

export default function PageHeading({ children, align = 'left', className = '' }) {
  const centered = align === 'center';
  return (
    <div className={`flex flex-col ${centered ? 'items-center text-center' : 'items-start'} ${className}`}>
      <h1 className="gold-text pb-1 text-4xl leading-tight drop-shadow-[0_2px_12px_rgb(0_0_0/0.6)] sm:text-5xl md:text-6xl">
        {children}
      </h1>
      <Ornament align={centered ? 'center' : 'left'} className="mt-2 w-48 sm:w-60" />
    </div>
  );
}

