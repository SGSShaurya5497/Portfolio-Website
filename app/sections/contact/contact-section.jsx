import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '~/data/portfolio';
import { playChime, playPing } from '~/utils/sfx';
import styles from './contact-section.module.css';

export function ContactSection({ onOpenResume }) {
  const [copied, setCopied] = useState('');
  const [subject, setSubject] = useState('SWE Internship Opportunity');
  const [message, setMessage] = useState('');

  const copy = (value, label) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    playChime();
    setCopied(label);
    setTimeout(() => setCopied(''), 2200);
  };

  const handleSend = e => {
    e.preventDefault();
    playPing(660, 0.06);
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message || 'Hey Shaurya, saw your portfolio and wanted to connect!')}`;
    window.location.href = mailto;
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.banner}>
          <span className={styles.kicker}>FINAL TRANSMISSION // OPEN FOR SWE INTERNSHIPS</span>
          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            Let&apos;s build something{' '}
            <span className={styles.serif}>worth shipping.</span>
          </motion.h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.left}>
            <button
              type="button"
              className={styles.contactCard}
              onClick={() => copy(PROFILE.email, 'email')}
              data-cursor="COPY"
            >
              <span className={styles.cardLbl}>EMAIL</span>
              <span className={styles.cardVal}>{PROFILE.email}</span>
              <span className={styles.cardAction}>
                {copied === 'email' ? 'COPIED ✓' : 'CLICK TO COPY'}
              </span>
            </button>

            <button
              type="button"
              className={styles.contactCard}
              onClick={() => copy(PROFILE.phone, 'phone')}
              data-cursor="COPY"
            >
              <span className={styles.cardLbl}>PHONE</span>
              <span className={styles.cardVal}>{PROFILE.phone}</span>
              <span className={styles.cardAction}>
                {copied === 'phone' ? 'COPIED ✓' : 'CLICK TO COPY'}
              </span>
            </button>

            <button
              type="button"
              className={styles.resumeCard}
              onClick={() => {
                playPing(620, 0.05);
                onOpenResume?.();
              }}
              data-cursor="CV"
            >
              <div>
                <span className={styles.cardLblDark}>THE ONE-PAGER</span>
                <div className={styles.resumeTitle}>Resume Dossier</div>
                <span className={styles.resumeSub}>Printable view · Updated 2027</span>
              </div>
              <span className={styles.resumeArrow}>↗</span>
            </button>

            <div className={styles.socialGrid}>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className={styles.socialTile}
                data-cursor="GH"
              >
                <span>GitHub</span>
                <strong>@{PROFILE.githubHandle} ↗</strong>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className={styles.socialTile}
                data-cursor="IN"
              >
                <span>LinkedIn</span>
                <strong>in/{PROFILE.handle} ↗</strong>
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className={styles.socialTile}
                data-cursor="LC"
              >
                <span>LeetCode</span>
                <strong>u/{PROFILE.handle} ↗</strong>
              </a>
            </div>
          </div>

          <form className={styles.composer} onSubmit={handleSend}>
            <div className={styles.compHead}>
              <span className={styles.compDot} />
              <span>DIRECT DISPATCH</span>
            </div>

            <label className={styles.field}>
              <span>Subject</span>
              <input
                type="text"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                required
              />
            </label>

            <label className={styles.field}>
              <span>Message</span>
              <textarea
                rows={5}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Tell me about the team, role, or problem you're building..."
                required
              />
            </label>

            <button type="submit" className={styles.sendBtn} data-cursor="SEND">
              <span>Launch Email Client</span>
              <span>→</span>
            </button>
          </form>
        </div>

        <footer className={styles.footer}>
          <div className={styles.footLeft}>
            <span className={styles.footName}>SHAURYA CHAUDHARY</span>
            <span className={styles.footSep}>·</span>
            <span>DTU Mathematics &amp; Computing (&apos;29)</span>
          </div>
          <div className={styles.footRight}>
            <span>&quot;Credibility Matters.&quot;</span>
            <span className={styles.footBlink} aria-hidden="true">
              _
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
