import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { playPaperRip } from '~/utils/sfx';
import styles from './page-tear.module.css';

const CHAPTER_TEARS = [
  { id: 'story', word: 'RIIIIP!', color: '#FFE6B8', accent: '#FF2257' },
  { id: 'signal', word: 'SHRED!', color: '#FFFDF7', accent: '#FFDE00' },
  { id: 'projects', word: 'CRASH!', color: '#DAF6FF', accent: '#00B8D9' },
  { id: 'journey', word: 'WHOOSH!', color: '#FFF3D6', accent: '#00B86B' },
  { id: 'stack', word: 'BAM!!', color: '#FFE1EB', accent: '#FF2257' },
  { id: 'contact', word: 'FINALE!', color: '#171333', accent: '#FFDE00' },
];

// Jagged diagonal comic paper tear seam coordinates (0..100 viewport percentages)
const SEAM_POINTS = [
  [54, 0],
  [48, 8],
  [56, 16],
  [46, 25],
  [55, 34],
  [45, 44],
  [54, 53],
  [44, 62],
  [53, 72],
  [45, 81],
  [52, 91],
  [46, 100],
];

const LEFT_POLY = `polygon(0% 0%, ${SEAM_POINTS.map(([x, y]) => `${x}% ${y}%`).join(', ')}, 0% 100%)`;
const RIGHT_POLY = `polygon(${SEAM_POINTS.map(([x, y]) => `${x}% ${y}%`).join(', ')}, 100% 100%, 100% 0%)`;
const LEFT_FIBER = `polygon(0% 0%, ${SEAM_POINTS.map(([x, y]) => `${x + 1.8}% ${y}%`).join(', ')}, 0% 100%)`;
const RIGHT_FIBER = `polygon(${SEAM_POINTS.map(([x, y]) => `${x - 1.8}% ${y}%`).join(', ')}, 100% 100%, 100% 0%)`;

export function PageTearOverlay() {
  const [tear, setTear] = useState(null);
  const activeSectionRef = useRef('intro');
  const cooldownRef = useRef(0);
  const readyRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    // Wait briefly so the initial preloader load doesn't trigger a false tear
    const readyTimer = setTimeout(() => {
      readyRef.current = true;
    }, 1500);

    const onScroll = () => {
      if (!readyRef.current) return;
      const now = Date.now();
      const midY = window.innerHeight * 0.42;

      let current = 'intro';
      for (const ch of CHAPTER_TEARS) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY) {
          current = ch.id;
        }
      }

      if (current !== activeSectionRef.current) {
        const prev = activeSectionRef.current;
        activeSectionRef.current = current;

        // Only trigger when entering a chapter (and respect cooldown so fast flinging stays clean)
        const cfg = CHAPTER_TEARS.find(c => c.id === current);
        if (cfg && prev !== current && now - cooldownRef.current > 2200) {
          cooldownRef.current = now;
          playPaperRip();
          const id = now;
          setTear({ ...cfg, key: id });
          setTimeout(() => {
            setTear(curr => (curr?.key === id ? null : curr));
          }, 1780);
        }
      }
    };

    const onManualTear = e => {
      const detail = e?.detail;
      if (!detail) return;
      const now = Date.now();
      cooldownRef.current = now;
      playPaperRip();
      setTear({
        id: `manual-${now}`,
        word: detail.word || 'RIP!',
        color: detail.color || '#FFF3D6',
        accent: detail.accent || '#FF2257',
        key: now,
      });
      setTimeout(() => {
        setTear(curr => (curr?.key === now ? null : curr));
      }, 1780);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('comic:tear', onManualTear);
    return () => {
      clearTimeout(readyTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('comic:tear', onManualTear);
    };
  }, []);

  return (
    <div className={styles.root} aria-hidden="true">
      <AnimatePresence>
        {tear && (
          <motion.div
            key={tear.key}
            className={styles.stage}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.28 } }}
          >
            {/* Left Torn Half (White Fibrous Edge + Colored Comic Sheet) */}
            <motion.div
              className={styles.halfWrap}
              initial={{ x: '0%', y: '0%', rotate: 0 }}
              animate={{ x: '-112%', y: '6%', rotate: -7 }}
              transition={{ duration: 1.38, delay: 0.26, ease: [0.55, 0, 0.25, 1] }}
            >
              <div className={styles.fiber} style={{ clipPath: LEFT_FIBER }} />
              <div
                className={styles.sheet}
                style={{
                  clipPath: LEFT_POLY,
                  backgroundColor: tear.color,
                }}
              >
                <div className={styles.halftone} />
              </div>
            </motion.div>

            {/* Right Torn Half */}
            <motion.div
              className={styles.halfWrap}
              initial={{ x: '0%', y: '0%', rotate: 0 }}
              animate={{ x: '112%', y: '-5%', rotate: 7 }}
              transition={{ duration: 1.38, delay: 0.26, ease: [0.55, 0, 0.25, 1] }}
            >
              <div className={styles.fiber} style={{ clipPath: RIGHT_FIBER }} />
              <div
                className={styles.sheet}
                style={{
                  clipPath: RIGHT_POLY,
                  backgroundColor: tear.color,
                }}
              >
                <div className={styles.halftone} />
              </div>
            </motion.div>

            {/* Glowing Jagged Seam Rip Line */}
            <motion.svg
              className={styles.seamSvg}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              initial={{ opacity: 1, scaleX: 1 }}
              animate={{ opacity: 0, scaleX: 2.4 }}
              transition={{ duration: 0.95, delay: 0.2, ease: 'easeOut' }}
            >
              <polyline
                points={SEAM_POINTS.map(([x, y]) => `${x},${y}`).join(' ')}
                fill="none"
                stroke="#0A0914"
                strokeWidth="1.6"
              />
              <polyline
                points={SEAM_POINTS.map(([x, y]) => `${x},${y}`).join(' ')}
                fill="none"
                stroke={tear.accent}
                strokeWidth="0.9"
              />
            </motion.svg>

            {/* Center Comic SFX Burst Stamp */}
            <motion.div
              className={styles.sfxWrap}
              initial={{ scale: 0.35, opacity: 0, rotate: -14 }}
              animate={{ scale: [0.4, 1.18, 1.05, 1.32], opacity: [0, 1, 1, 0], rotate: [-14, -4, -3, 5] }}
              transition={{ duration: 1.48, times: [0, 0.16, 0.68, 1], ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className={styles.sfxStamp}
                style={{ backgroundColor: tear.accent, color: tear.accent === '#FFDE00' ? '#0A0914' : '#FFFFFF' }}
              >
                {tear.word}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
