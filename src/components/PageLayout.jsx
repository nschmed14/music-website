/**
 * @file PageLayout.jsx
 * @description Shared page shell: tab title, content area, footer.
 * The page backgrounds live in Background.jsx so they can cross-fade between pages.
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { useEffect } from 'react';
import Footer from './Footer';

const SITE_NAME = 'Noah Schmedding';
const DEFAULT_TITLE = 'Noah Schmedding - Saxophonist';

/**
 * @param {object}  props
 * @param {string}  [props.title]  Page name for the browser tab (e.g. "Bio" -> "Bio | Noah Schmedding")
 */
export default function PageLayout({ title, children }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  }, [title]);

  return (
    <div className="relative flex min-h-svh flex-col">
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  );
}
