/**
 * @file Home.jsx
 * @description Home page: the animated signature, with a tagline and links that appear once it's written
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { Link } from 'react-router-dom';
import PageLayout from './PageLayout';
import Signature from './Signature';
import Ornament from './Ornament';

export default function Home() {
  return (
    <PageLayout>
      <h1 className="sr-only">Noah Schmedding, Saxophonist</h1>
      <div className="flex flex-1 flex-col px-[6vw] pb-8 pt-24 desk:justify-center desk:pb-20 desk:pt-28">
        <Signature
          className="flex flex-1 flex-col items-center desk:flex-none desk:self-start"
          // Sized by width, but also capped by viewport height (image is ~2:1) so it fits short screens
          svgClassName="w-[min(88vw,max(15rem,(100svh-20rem)*2),640px)] desk:w-[min(44vw,(100svh-24rem)*2,900px)]"
        >
          <div className="after-signature mt-2 flex flex-col items-center text-center [text-shadow:0_2px_14px_rgb(0_0_0/0.95)] sm:mt-4">
            <Ornament className="w-52 sm:w-72" />
            <p className="mt-3 font-ringbearer text-lg tracking-[0.18em] text-gold-light sm:text-xl desk:text-2xl">
              Saxophonist <span className="mx-1 text-gold-dim">✦</span> Educator
            </p>
            <p className="mt-1 text-lg italic text-parchment/80 desk:text-xl">Madison, Wisconsin</p>
          </div>

          <nav
            aria-label="Get started"
            className="after-signature mt-auto flex flex-wrap justify-center gap-3 pt-8 sm:gap-4 desk:mt-10 desk:pt-0"
            style={{ '--delay': '3.8s' }}
          >
            <Link to="/contact" className="btn-gold">
              Lesson Inquiries
            </Link>
            <Link to="/media" className="btn-ghost">
              Performances
            </Link>
          </nav>
        </Signature>
      </div>
    </PageLayout>
  );
}
