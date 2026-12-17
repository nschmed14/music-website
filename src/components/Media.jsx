/**
 * @file Media.jsx
 * @description Media page: video performances and photo gallery
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageLayout from './PageLayout';
import Reveal from './Reveal';

const PHOTOS = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: n,
  thumb: `/assets/photos/thumbs/photo${n}.webp`,
  full: `/assets/photos/photo${n}.webp`,
  alt: `Noah Schmedding performance photo ${n}`,
}));

const VIDEOS = [
  {
    id: 'qKee9bEtlto',
    title: 'Pequeña Czarda',
    composer: 'Pedro Iturralde',
    description:
      "Live performance from my year 1 master's recital in Spring of 2025.\n\nFeaturing:\nAlto Saxophone - Dr. Andrew MacRossie\nPiano - Dr. Elizabeth Vaughan",
  },
  {
    id: 'EtzSO-1u9YU',
    title: 'Concerto for Alto Saxophone and Band I. Energetic',
    composer: 'Paul Creston',
    description:
      'Recorded in November of 2023 in preparation for my masters degree audition cycle\n\nFeaturing:\nPiano - Patrick Flannery',
  },
  {
    id: '9-_qDosZBzg',
    title: 'Concerto for Alto Saxophone and Band III. Rhythmic',
    composer: 'Paul Creston',
    description:
      'Recorded in November of 2023 in preparation for my masters degree audition cycle\n\nFeaturing:\nPiano - Patrick Flannery',
  },
];

const TABS = [
  { id: 'video', label: 'Video' },
  { id: 'photo', label: 'Photo' },
];

/**
 * Shows the video's thumbnail with a play button; the YouTube player (≈1MB+ of
 * scripts per video) only loads when it's tapped.
 */
function YouTubeVideo({ id, title }) {
  const [playing, setPlaying] = useState(false);
  const thumb = (q) => `https://i.ytimg.com/vi_webp/${id}/${q}.webp`;

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1&playsinline=1`}
        className="absolute inset-0 h-full w-full"
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group absolute inset-0 block h-full w-full"
      aria-label={`Play ${title}`}
    >
      <img
        src={thumb('hqdefault')}
        srcSet={`${thumb('hqdefault')} 480w, ${thumb('sddefault')} 640w, ${thumb('maxresdefault')} 1280w`}
        sizes="(min-width: 1024px) 50vw, 100vw"
        alt=""
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <span className="absolute inset-0 bg-ink/30 transition-colors duration-500 group-hover:bg-ink/5" />
      {/* Gold play button */}
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light/70 bg-ink/60 text-gold-light shadow-[0_0_30px_-4px_rgb(201_165_92/0.6)] backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:border-gold-bright group-hover:text-gold-bright group-hover:shadow-[0_0_40px_0_rgb(246_220_143/0.6)] sm:h-20 sm:w-20">
        <svg className="ml-1 h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M6 3.5v17l14-8.5z" />
        </svg>
      </span>
    </button>
  );
}

function Videos() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 lg:space-y-20">
      {VIDEOS.map((video, i) => (
        <Reveal
          as="article"
          key={video.id}
          className={`panel flex flex-col !p-0 ${i % 2 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
        >
          <div className="relative aspect-video w-full overflow-hidden bg-ink lg:w-2/3">
            <YouTubeVideo id={video.id} title={`${video.title} - ${video.composer}`} />
          </div>
          <div className="flex w-full flex-col justify-center p-6 lg:w-1/3 lg:p-8">
            <h2 className="gold-text pb-1 text-2xl leading-snug md:text-3xl">{video.title}</h2>
            <p className="mb-4 mt-1 text-xl italic text-gold-light/80">{video.composer}</p>
            <div className="mb-4 h-px w-16 bg-gradient-to-r from-gold/60 to-transparent" />
            <p className="whitespace-pre-line text-lg leading-relaxed text-parchment/85">{video.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function Lightbox({ index, onClose, onStep }) {
  const touchX = useRef(null);
  const photo = PHOTOS[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose, onStep]);

  const control =
    'absolute z-10 rounded-full border border-gold/40 bg-ink/70 p-3 text-gold-light backdrop-blur-sm transition hover:border-gold-light hover:text-gold-bright hover:shadow-[0_0_20px_-2px_rgb(201_165_92/0.6)]';
  const arrow = `${control} top-1/2 -translate-y-1/2`;

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md sm:p-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      <motion.img
        key={photo.id}
        src={photo.full}
        alt={photo.alt}
        className="max-h-full max-w-full border border-gold/25 object-contain shadow-[0_0_80px_-20px_rgb(201_165_92/0.5)]"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      />
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-ringbearer text-sm tracking-[0.2em] text-gold-light/80">
        {index + 1} / {PHOTOS.length}
      </p>
      <button
        type="button"
        className={`${control} right-3 top-3`}
        onClick={onClose}
        aria-label="Close"
        autoFocus
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeWidth="2" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <button
        type="button"
        className={`${arrow} left-3`}
        onClick={(e) => {
          e.stopPropagation();
          onStep(-1);
        }}
        aria-label="Previous photo"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        className={`${arrow} right-3`}
        onClick={(e) => {
          e.stopPropagation();
          onStep(1);
        }}
        aria-label="Next photo"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </motion.div>
  );
}

function Photos() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((dir) => setOpen((i) => (i + dir + PHOTOS.length) % PHOTOS.length), []);

  return (
    <>
      <div className="mx-auto max-w-7xl columns-1 gap-6 sm:columns-2 lg:columns-3">
        {PHOTOS.map((photo, i) => (
          <Reveal key={photo.id} delay={(i % 3) * 0.08} className="mb-6 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden border border-gold/15 bg-ink/40 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)] transition duration-500 hover:border-gold/60 hover:shadow-[0_0_40px_-10px_rgb(201_165_92/0.55)]"
              aria-label={`View ${photo.alt}`}
            >
              <img
                src={photo.thumb}
                alt={photo.alt}
                className="h-auto w-full transition duration-700 group-hover:scale-105 group-hover:brightness-110"
                loading="lazy"
                decoding="async"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-0" />
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </>
  );
}

export default function Media() {
  const [activeTab, setActiveTab] = useState('video');

  // Arrow keys move between tabs (standard tablist behavior)
  const onTabKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = TABS.findIndex((t) => t.id === activeTab);
    const next = TABS[(i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length];
    setActiveTab(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <PageLayout title="Media">
      <div className="page-top px-4 pb-16 sm:px-8">
        <h1 className="sr-only">Media</h1>
        <div className="mb-10 flex justify-center sm:mb-16">
          <div
            className="inline-flex gap-1 border border-gold/25 bg-ink/60 p-1 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.9)] backdrop-blur-md"
            role="tablist"
            aria-label="Media type"
            onKeyDown={onTabKey}
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="media-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-8 py-2.5 font-ringbearer text-lg tracking-wider transition-colors duration-300 sm:px-12 sm:py-3 sm:text-xl ${
                    active ? 'glow-text text-gold-bright' : 'text-parchment/70 hover:text-gold-light'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="media-tab"
                      className="absolute inset-0 border border-gold/60 bg-gradient-to-b from-gold/20 to-gold/5"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            id="media-panel"
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'video' ? <Videos /> : <Photos />}
          </motion.div>
        </AnimatePresence>
      </div>
    </PageLayout>
  );
}
