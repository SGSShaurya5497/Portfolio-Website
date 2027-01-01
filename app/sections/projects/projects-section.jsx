import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS } from '~/data/portfolio';
import { playPing, playTick } from '~/utils/sfx';
import styles from './projects-section.module.css';

const CATEGORIES = ['ALL', 'FULL-STACK', 'AI / CV', 'SYSTEMS / FINTECH', 'WEB3'];

function ProjectVisual({ type, accent }) {
  if (type === 'gymward') {
    return (
      <div className={styles.visGymward}>
        <div className={styles.cyberGridFloor} aria-hidden="true" />
        <div className={styles.bioRings} aria-hidden="true">
          <i />
          <i />
        </div>
        <svg viewBox="0 0 180 120" className={styles.faceScanSvg} aria-hidden="true">
          <path
            d="M36 28 L36 16 L48 16 M132 16 L144 16 L144 28 M36 92 L36 104 L48 104 M132 104 L144 104 L144 92"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polygon
            points="90,26 114,42 110,74 90,90 70,74 66,42"
            fill="rgba(52,211,153,0.1)"
            stroke={accent}
            strokeWidth="1.5"
          />
          <line x1="66" y1="42" x2="114" y2="42" stroke={accent} strokeWidth="0.8" opacity="0.6" />
          <line x1="70" y1="74" x2="110" y2="74" stroke={accent} strokeWidth="0.8" opacity="0.6" />
          <line x1="90" y1="26" x2="90" y2="90" stroke={accent} strokeWidth="0.8" opacity="0.5" />
          <circle cx="80" cy="52" r="2.2" fill={accent} />
          <circle cx="100" cy="52" r="2.2" fill={accent} />
          <circle cx="90" cy="64" r="1.8" fill={accent} />
        </svg>
        <div className={styles.scanLaser} style={{ background: accent }} />
        <div className={styles.qrMock}>
          {Array.from({ length: 16 }).map((_, i) => (
            <i
              key={i}
              style={{
                opacity: [0, 1, 3, 4, 6, 9, 10, 12, 14, 15].includes(i) ? 0.95 : 0.16,
                background: accent,
              }}
            />
          ))}
        </div>
        <div className={styles.hudTag} style={{ color: accent }}>
          FACE.ID // MATCH 99.2%
        </div>
      </div>
    );
  }

  if (type === 'ghostnet') {
    return (
      <div className={styles.visGhostnet}>
        <div className={styles.sonarTopo} aria-hidden="true" />
        <div className={styles.radarCircle} />
        <div className={styles.radarCircleInner} />
        <div className={styles.radarSweep} />
        <svg viewBox="0 0 240 120" className={styles.sonarWaveSvg} aria-hidden="true">
          <path
            d="M0 78 Q 25 60 50 76 T 100 68 T 150 48 T 200 72 T 240 62"
            fill="none"
            stroke="rgba(34,229,255,0.48)"
            strokeWidth="1.5"
          />
          <path
            d="M0 90 Q 30 78 60 88 T 120 82 T 180 64 T 240 84"
            fill="none"
            stroke="rgba(34,229,255,0.22)"
            strokeWidth="1.2"
          />
          <rect
            x="126"
            y="34"
            width="58"
            height="36"
            fill="rgba(255,94,58,0.12)"
            stroke="#FF5E3A"
            strokeWidth="1.5"
            strokeDasharray="6 3"
          />
          <circle cx="155" cy="52" r="3" fill="#FF5E3A" />
        </svg>
        <div className={styles.bbox}>
          <span>NET · 0.94</span>
        </div>
        <div className={styles.hudTag} style={{ color: accent }}>
          SONAR // 12.97°N 77.59°E
        </div>
      </div>
    );
  }

  if (type === 'arb') {
    return (
      <div className={styles.visArb}>
        <svg viewBox="0 0 320 120" className={styles.arbSvg}>
          <path
            d="M0 90 L38 78 L72 86 L108 48 L142 64 L178 30 L214 54 L250 22 L286 42 L320 16"
            fill="none"
            stroke="#FF5E3A"
            strokeWidth="2.5"
          />
          <path
            d="M0 100 L44 92 L82 95 L120 72 L158 76 L196 58 L234 62 L274 44 L320 38"
            fill="none"
            stroke="#22E5FF"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
        </svg>
        <div className={styles.arbReadout}>
          <span>Z +2.14</span>
          <span>14.2 BPS</span>
        </div>
      </div>
    );
  }

  if (type === 'briefing') {
    return (
      <div className={styles.visBriefing}>
        <div className={styles.tileGrid}>
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className={styles.tile}
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'poker') {
    return (
      <div className={styles.visPoker}>
        <div className={styles.cardFan}>
          <div className={styles.playCard}>A♠</div>
          <div className={`${styles.playCard} ${styles.playCardRed}`}>K♥</div>
          <div className={styles.playCard}>Q♠</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.visChain}>
      <div className={styles.chainNodes}>
        {[0, 1, 2, 3].map(n => (
          <div key={n} className={styles.chainBlock} style={{ borderColor: accent }}>
            <span style={{ background: accent }} />
            0x{((n + 1) * 419).toString(16).toUpperCase()}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen, large }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handleMove = e => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -9;
    const ry = ((x / rect.width) - 0.5) * 9;
    setTilt({ rx, ry, mx: (x / rect.width) * 100, my: (y / rect.height) * 100 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`${styles.card} ${large ? styles.cardLarge : ''}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        '--mx': `${tilt.mx}%`,
        '--my': `${tilt.my}%`,
        '--accent': project.accent,
      }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onClick={() => {
        playPing(580, 0.05);
        onOpen(project);
      }}
      data-cursor="OPEN"
    >
      <div className={styles.spotlight} aria-hidden="true" />
      <div className={styles.visualBox}>
        <ProjectVisual type={project.visual} accent={project.accent} />
        <div className={styles.badge} style={{ borderColor: project.accent, color: project.accent }}>
          {project.badge}
        </div>
        <div className={styles.metricPill}>
          <strong>{project.metric}</strong>
          <span>{project.metricLabel}</span>
        </div>
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardTop}>
          <span className={styles.cardCat}>{project.category}</span>
          <span className={styles.cardYear}>{project.year}</span>
        </div>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardTagline}>{project.tagline}</p>

        <div className={styles.stackRow}>
          {project.stack.slice(0, large ? 6 : 4).map(tech => (
            <span key={tech} className={styles.techPill}>
              {tech}
            </span>
          ))}
        </div>

        <div className={styles.cardFooter}>
          <span className={styles.openHint}>
            Inspect dossier <span className={styles.arrow}>→</span>
          </span>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className={styles.ghLink}
            onClick={e => e.stopPropagation()}
            data-cursor="GH"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'ALL' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  const featured = filter === 'ALL' ? filtered.filter(p => p.featured) : [];
  const rest = filter === 'ALL' ? filtered.filter(p => !p.featured) : filtered;

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.kicker}>CHAPTER 03 // SELECTED BUILDS</span>
            <h2 className={styles.title}>
              The Build <span className={styles.accentText}>Vault.</span>
            </h2>
          </div>
          <p className={styles.copy}>
            Production apps, computer vision pipelines, quant terminals, and on-chain systems.
            Tilt any card, or open its dossier for the full breakdown.
          </p>
        </div>

        <div className={styles.filterBar} role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`${styles.filterBtn} ${filter === cat ? styles.filterActive : ''}`}
              onClick={() => {
                playTick();
                setFilter(cat);
              }}
              data-cursor="FILTER"
            >
              {filter === cat && (
                <motion.span
                  layoutId="proj-filter-bg"
                  className={styles.filterPill}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className={styles.filterTxt}>
                {cat}{' '}
                <span className={styles.filterCount}>
                  {cat === 'ALL'
                    ? PROJECTS.length
                    : PROJECTS.filter(p => p.category === cat).length}
                </span>
              </span>
            </button>
          ))}
        </div>

        {featured.length > 0 && (
          <div className={styles.featuredGrid}>
            {featured.map(project => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} large />
            ))}
          </div>
        )}

        <motion.div layout className={styles.vaultGrid}>
          <AnimatePresence mode="popLayout">
            {rest.map(project => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Slide-Over Project Dossier Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className={styles.drawerBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.aside
              className={styles.drawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} project details`}
            >
              <div className={styles.drawerTop}>
                <span className={styles.drawerCode} style={{ color: selected.accent }}>
                  DOSSIER // {selected.id.toUpperCase()}
                </span>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={() => setSelected(null)}
                  data-cursor="CLOSE"
                >
                  ESC ✕
                </button>
              </div>

              <div className={styles.drawerVisual}>
                <ProjectVisual type={selected.visual} accent={selected.accent} />
              </div>

              <div className={styles.drawerContent}>
                <div className={styles.drawerMeta}>
                  <span>{selected.role}</span>
                  <span>·</span>
                  <span>{selected.year}</span>
                </div>
                <h3 className={styles.drawerTitle}>{selected.title}</h3>
                <p className={styles.drawerDesc}>{selected.description}</p>

                <div className={styles.drawerSub}>KEY HIGHLIGHTS</div>
                <ul className={styles.drawerList}>
                  {selected.highlights.map((h, i) => (
                    <li key={i}>
                      <span className={styles.bullet} style={{ background: selected.accent }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.drawerSub}>TECH STACK</div>
                <div className={styles.drawerTags}>
                  {selected.stack.map(tech => (
                    <span key={tech} className={styles.drawerTag}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.drawerActions}>
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.drawerPrimary}
                    style={{ background: selected.accent }}
                    data-cursor="OPEN"
                  >
                    Open on GitHub ↗
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
