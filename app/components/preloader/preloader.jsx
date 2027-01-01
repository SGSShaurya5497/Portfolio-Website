import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './preloader.module.css';

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 920;
    let raf = 0;

    const tick = now => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          aria-hidden="true"
        >
          <motion.div
            className={styles.curtainTop}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className={styles.curtainBot}
            exit={{ y: '100%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className={styles.center}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <div className={styles.eyebrow}>INITIALIZING SIGNAL // DTU.IN</div>
            <div className={styles.counter}>{String(count).padStart(3, '0')}</div>
            <div className={styles.bar}>
              <div className={styles.fill} style={{ transform: `scaleX(${count / 100})` }} />
            </div>
            <div className={styles.sub}>SHAURYA CHAUDHARY — CREDIBILITY MATTERS</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
