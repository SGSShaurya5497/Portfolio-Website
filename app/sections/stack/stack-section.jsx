import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '~/data/portfolio';
import { playTick } from '~/utils/sfx';
import styles from './stack-section.module.css';

const MARQUEE_A = [
  'PYTHON',
  'TYPESCRIPT',
  'C++',
  'RUST',
  'FASTAPI',
  'REACT',
  'NEXT.JS',
  'POSTGRESQL',
  'DOCKER',
];

const MARQUEE_B = [
  'COMPUTER VISION',
  'TENSORFLOW',
  'KERAS',
  'SCIKIT-LEARN',
  'REDIS',
  'PRISMA',
  'CAPACITOR',
  'SOLIDITY',
  'IPFS',
];

export function StackSection() {
  const [activeGroup, setActiveGroup] = useState('ALL');

  return (
    <section id="stack" className={styles.section}>
      {/* Opposite-Direction Kinetic Marquees */}
      <div className={styles.marqueeWrap} aria-hidden="true">
        <div className={styles.marqueeRow}>
          <div className={styles.marqueeTrackLeft}>
            {[...MARQUEE_A, ...MARQUEE_A].map((item, idx) => (
              <span key={`a-${idx}`} className={styles.marqueeItem}>
                {item} <i className={styles.sepDot} />
              </span>
            ))}
          </div>
        </div>
        <div className={styles.marqueeRow}>
          <div className={styles.marqueeTrackRight}>
            {[...MARQUEE_B, ...MARQUEE_B].map((item, idx) => (
              <span key={`b-${idx}`} className={`${styles.marqueeItem} ${styles.marqueeOutline}`}>
                {item} <i className={styles.sepDotEmber} />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.kicker}>CHAPTER 05 // CAPABILITIES</span>
            <h2 className={styles.title}>
              The <span className={styles.accent}>Arsenal.</span>
            </h2>
          </div>

          <div className={styles.tabs}>
            <button
              type="button"
              className={`${styles.tab} ${activeGroup === 'ALL' ? styles.tabActive : ''}`}
              onClick={() => {
                playTick();
                setActiveGroup('ALL');
              }}
            >
              All
            </button>
            {SKILL_GROUPS.map(g => (
              <button
                key={g.id}
                type="button"
                className={`${styles.tab} ${activeGroup === g.id ? styles.tabActive : ''}`}
                onClick={() => {
                  playTick();
                  setActiveGroup(g.id);
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {SKILL_GROUPS.map((group, idx) => {
            const dimmed = activeGroup !== 'ALL' && activeGroup !== group.id;
            return (
              <motion.div
                key={group.id}
                className={`${styles.groupCard} ${dimmed ? styles.groupDim : ''}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                style={{ '--grp-accent': group.accent }}
              >
                <div className={styles.groupHead}>
                  <span className={styles.groupDot} style={{ background: group.accent }} />
                  <span className={styles.groupTitle}>{group.label}</span>
                  <span className={styles.groupCount}>0{group.items.length}</span>
                </div>
                <div className={styles.pills}>
                  {group.items.map(skill => (
                    <span
                      key={skill}
                      className={styles.pill}
                      onMouseEnter={() => playTick()}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
