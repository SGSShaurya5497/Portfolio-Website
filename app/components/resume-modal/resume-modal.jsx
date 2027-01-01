import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE, SKILL_GROUPS } from '~/data/portfolio';
import styles from './resume-modal.module.css';

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.sheet}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Shaurya Chaudhary Resume"
          >
            <div className={styles.toolbar}>
              <span className={styles.toolLabel}>RESUME DOSSIER // 1 PAGE</span>
              <div className={styles.toolActions}>
                <button
                  type="button"
                  className={styles.printBtn}
                  onClick={() => window.print()}
                >
                  Print / Save PDF
                </button>
                <button type="button" className={styles.closeBtn} onClick={onClose}>
                  Close ✕
                </button>
              </div>
            </div>

            <div className={styles.paper}>
              <header className={styles.rHead}>
                <h2>SHAURYA</h2>
                <p>
                  {PROFILE.phone} · <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </p>
                <p>
                  <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
                    github.com/SGSShaurya5497
                  </a>{' '}
                  ·{' '}
                  <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
                    linkedin.com/in/sinxshaurya
                  </a>{' '}
                  ·{' '}
                  <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
                    leetcode.com/u/sinxshaurya
                  </a>
                </p>
              </header>

              <section className={styles.rSec}>
                <h3>SUMMARY</h3>
                <p>
                  Second-year B.Tech Mathematics &amp; Computing student at DTU seeking a Software
                  Engineering Internship. Builds full-stack and machine learning applications with
                  Python, TypeScript, React and FastAPI.
                </p>
              </section>

              <section className={styles.rSec}>
                <h3>EDUCATION</h3>
                <div className={styles.rRow}>
                  <strong>Delhi Technological University</strong>
                  <span>2025 – 2029</span>
                </div>
                <p>B.Tech, Mathematics &amp; Computing</p>
              </section>

              <section className={styles.rSec}>
                <h3>PROJECTS</h3>
                <div className={styles.rProj}>
                  <strong>Gymward | React, TypeScript, FastAPI, PostgreSQL, Capacitor</strong>
                  <ul>
                    <li>
                      Built a full-stack gym management application with role-based owner and member
                      views, fee tracking and QR-based joining and attendance.
                    </li>
                    <li>
                      Implemented face recognition search so gym owners can identify a member from a
                      photo.
                    </li>
                    <li>
                      Developed REST APIs with FastAPI and PostgreSQL, deployed a Dockerized backend
                      and packaged the React app for Android using Capacitor.
                    </li>
                  </ul>
                </div>

                <div className={styles.rProj}>
                  <strong>GhostNet | Next.js, FastAPI, Computer Vision</strong>
                  <ul>
                    <li>
                      Built an end-to-end computer vision pipeline that detects man-made marine
                      debris in side-scan sonar imagery using a trained machine learning model.
                    </li>
                    <li>
                      Developed a Next.js dashboard and FastAPI backend for confidence-scored,
                      geotagged detection reports.
                    </li>
                  </ul>
                </div>
              </section>

              <section className={styles.rSec}>
                <h3>TECHNICAL SKILLS</h3>
                {SKILL_GROUPS.map(g => (
                  <p key={g.id} className={styles.skillLine}>
                    <strong>{g.label}:</strong> {g.items.join(', ')}
                  </p>
                ))}
              </section>

              <section className={styles.rSec}>
                <h3>PROBLEM SOLVING</h3>
                <ul>
                  <li>Solved 193 Data Structures and Algorithms problems on LeetCode (C++).</li>
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
