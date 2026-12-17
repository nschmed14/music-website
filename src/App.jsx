/**
 * @file App.jsx
 * @description Routing, persistent header and background, and page transitions
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import ErrorBoundary from './components/ErrorBoundary';
import Background from './components/Background';
import Header from './components/Header';
import PageLayout from './components/PageLayout';
import PageHeading from './components/PageHeading';
import Home from './components/Home';
import Bio from './components/Bio';
import Media from './components/Media';
import Contact from './components/Contact';

const NotFound = () => (
  <PageLayout title="Page Not Found">
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <PageHeading align="center">Lost in the Fog</PageHeading>
      <p className="mb-10 mt-6 text-xl text-parchment-muted">This page doesn&apos;t exist.</p>
      <Link to="/" className="btn-gold">
        Return Home
      </Link>
    </div>
  </PageLayout>
);

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/bio" element={<Bio />} />
          <Route path="/media" element={<Media />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ErrorBoundary>
          <Background />
          <Header />
          <AnimatedRoutes />
        </ErrorBoundary>
      </MotionConfig>
    </BrowserRouter>
  );
}
