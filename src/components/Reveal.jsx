/**
 * @file Reveal.jsx
 * @description Fades and lifts its content into place the first time it scrolls into view
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { motion } from 'framer-motion';

export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}
