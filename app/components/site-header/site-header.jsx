import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { playPing, playTick, setSfxEnabled } from '~/utils/sfx';
import styles from './site-header.module.css';

const NAV_ITEMS = [
  { id: 'story', label: 'Story' },
  { id: 'signal', label: 'Signal' },
  { id: 'projects', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export function SiteHeader({ onOpenResume }) {
  const [depth, setDepth] = useState(0);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [sfx, setSfx] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((y / max) * 100)));
      setDepth(pct);
      setScrolled(y > 40);

      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 80) {
          current = item.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleSfx = () => {
    const next = !sfx;
    setSfx(next);
    setSfxEnabled(next);
  };

  const handleNav = id => {
    playTick();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <a
            href="#intro"
            className={styles.brand}
            data-cursor="TOP"
            onClick={e => {
              e.preventDefault();
              playPing(480, 0.04);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className={styles.brandMark}>
              <span className={styles.brandDot} />
              SC
            </span>
            <span className={styles.brandMeta}>DTU // &apos;29</span>
          </a>

          <nav className={styles.nav} aria-label="Primary">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                type="button"
                className={`${styles.navBtn} ${active === item.id ? styles.navActive : ''}`}
                onClick={() => handleNav(item.id)}
                onMouseEnter={() => playTick()}
                data-cursor="JUMP"
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill-active"
                    className={styles.navIndicator}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className={styles.navText}>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className={styles.controls}>
            <span className={styles.depth} aria-label={`Scroll depth ${depth} percent`}>
              <span className={styles.depthLabel}>DEPTH</span>
              <span className={styles.depthValue}>{String(depth).padStart(3, '0')}%</span>
            </span>

            <button
              type="button"
              className={`${styles.iconBtn} ${sfx ? styles.sfxOn : ''}`}
              onClick={toggleSfx}
              aria-label={sfx ? 'Mute sound effects' : 'Enable sound effects'}
              data-cursor={sfx ? 'MUTE' : 'SFX'}
            >
              <span className={styles.waveBars}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.sfxText}>{sfx ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              className={styles.resumeBtn}
              onClick={() => {
                playPing(620, 0.05);
                onOpenResume?.();
              }}
              data-cursor="CV"
            >
              Resume
            </button>

            <button
              type="button"
              className={styles.menuToggle}
              onClick={() => {
                playTick();
                setMenuOpen(v => !v);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <span className={`${styles.burgerLine} ${menuOpen ? styles.lineTopOpen : ''}`} />
              <span className={`${styles.burgerLine} ${menuOpen ? styles.lineBotOpen : ''}`} />
            </button>
          </div>
        </div>
        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressFill} style={{ transform: `scaleX(${depth / 100})` }} />
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.drawer}
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.drawerInner}>
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  className={styles.drawerLink}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleNav(item.id)}
                >
                  <span className={styles.drawerIndex}>0{idx + 1}</span>
                  <span>{item.label}</span>
                </motion.button>
              ))}
              <button
                type="button"
                className={styles.drawerResume}
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume?.();
                }}
              >
                View Resume Dossier →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
