import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CERTIFICATIONS, JOURNEY } from '~/data/portfolio';
import { playTick } from '~/utils/sfx';
import styles from './journey-section.module.css';

export function JourneySection() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 60%'],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.kicker}>CHAPTER 04 // TIMELINE &amp; CREDENTIALS</span>
          <h2 className={styles.title}>
            The <span className={styles.serif}>Trajectory.</span>
          </h2>
          <p className={styles.copy}>
            Everything earned so far — building a live startup, contributing to DTU robotics,
            studying Mathematics &amp; Computing, and verifying AI fundamentals.
          </p>
        </div>

        <div ref={listRef} className={styles.timeline}>
          <div className={styles.spineTrack} aria-hidden="true">
            <motion.div className={styles.spineFill} style={{ scaleY: spineScale }} />
          </div>

          {JOURNEY.map((item, idx) => (
            <motion.div
              key={item.id}
              className={styles.node}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => playTick()}
            >
              <div
                className={styles.dot}
                style={{ borderColor: item.accent, boxShadow: `0 0 18px ${item.accent}66` }}
              >
                <span style={{ background: item.accent }} />
              </div>

              <div className={styles.card}>
                <div className={styles.cardMeta}>
                  <span className={styles.type} style={{ color: item.accent }}>
                    {item.type}
                  </span>
                  <span className={styles.period}>{item.period}</span>
                </div>
                <h3 className={styles.role}>{item.title}</h3>
                <div className={styles.orgRow}>
                  <strong>{item.org}</strong>
                  <span>·</span>
                  <span className={styles.loc}>{item.location}</span>
                </div>
                <ul className={styles.points}>
                  {item.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
                <div className={styles.tags}>
                  {item.tags.map(tag => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className={styles.certsBlock}>
          <div className={styles.certsHead}>LICENSES &amp; CERTIFICATIONS</div>
          <div className={styles.certsGrid}>
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                className={styles.certCard}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                style={{ '--cert-accent': cert.accent }}
                data-cursor="CERT"
              >
                <div className={styles.certGlow} aria-hidden="true" />
                <div className={styles.certTop}>
                  <span className={styles.certIssuer} style={{ color: cert.accent }}>
                    {cert.issuer}
                  </span>
                  <span className={styles.certDate}>{cert.issued}</span>
                </div>
                <h4 className={styles.certTitle}>{cert.title}</h4>
                <div className={styles.certId}>ID // {cert.credentialId}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
