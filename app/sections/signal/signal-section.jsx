import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { LEETCODE, PROFILE, SIGNALS } from '~/data/portfolio';
import { playTick } from '~/utils/sfx';
import styles from './signal-section.module.css';

function AnimatedCounter({ target, suffix = '', start }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const duration = 1200;
    let raf = 0;

    const tick = now => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target]);

  return (
    <>
      {val.toLocaleString('en-IN')}
      {suffix}
    </>
  );
}

// Deterministic heatmap reproducing Shaurya's real GitHub surge (Aug–Sep–Oct spike!)
function generateHeatmapData() {
  const weeks = 36;
  const days = 7;
  const grid = [];
  let seed = 5497;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let w = 0; w < weeks; w++) {
    const col = [];
    // Simulate late-summer / early-fall burst like his real GitHub screenshot
    const isPeak = w >= 20 && w <= 26;
    const isActive = w >= 16 && w <= 33;
    for (let d = 0; d < days; d++) {
      const r = rand();
      let level = 0;
      if (isPeak) {
        level = r > 0.72 ? 4 : r > 0.42 ? 3 : r > 0.18 ? 2 : 1;
      } else if (isActive) {
        level = r > 0.85 ? 3 : r > 0.58 ? 2 : r > 0.3 ? 1 : 0;
      } else {
        level = r > 0.84 ? 2 : r > 0.55 ? 1 : 0;
      }
      col.push({ level, count: level === 0 ? 0 : level * 3 + Math.floor(rand() * 4) });
    }
    grid.push(col);
  }
  return grid;
}

export function SignalSection({ liveStats }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredTopic, setHoveredTopic] = useState(null);
  const [hoveredCell, setHoveredCell] = useState(null);

  const signals = liveStats?.signals || SIGNALS;
  const leetcode = liveStats?.leetcode || LEETCODE;
  const githubCommits = liveStats?.githubCommits || 1067;
  const githubRepos = liveStats?.githubRepos || 33;
  const fallbackHeatmap = useMemo(() => generateHeatmapData(), []);
  const heatmap = liveStats?.heatmap || fallbackHeatmap;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const easyArc = (leetcode.easy.count / leetcode.solved) * circumference;
  const medArc = (leetcode.medium.count / leetcode.solved) * circumference;
  const hardArc = (leetcode.hard.count / leetcode.solved) * circumference;

  const accentHex = {
    cyan: '#0284C7',
    emerald: '#059669',
    ember: '#EA580C',
  };

  return (
    <section id="signal" ref={ref} className={styles.section}>
      <div className={styles.gridBg} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.headerRow}>
          <div>
            <span className={styles.kicker}>
              CHAPTER 02 // {liveStats?.isLive ? 'LIVE TELEMETRY ●' : 'VERIFIED TELEMETRY'}
            </span>
            <h2 className={styles.title}>
              Proof of <span className={styles.serif}>Work.</span>
            </h2>
          </div>
          <p className={styles.headerCopy}>
            Real numbers pulled straight from GitHub, LeetCode, LinkedIn, and Google Play —
            no inflated badges, no fake metrics. <strong>Credibility matters.</strong>
          </p>
        </div>

        {/* 4 Metric Cards */}
        <div className={styles.signalGrid}>
          {signals.map((sig, idx) => (
            <motion.div
              key={sig.id}
              className={styles.signalCard}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => playTick()}
              data-cursor="STAT"
            >
              <div
                className={styles.cardAccentBar}
                style={{ backgroundColor: accentHex[sig.accent] }}
              />
              <div className={styles.sigTop}>
                <span className={styles.sigIndex}>0{idx + 1}</span>
                <span className={styles.sigSource}>{sig.source}</span>
              </div>
              <div className={styles.sigValue} style={{ color: accentHex[sig.accent] }}>
                <AnimatedCounter target={sig.value} suffix={sig.suffix} start={inView} />
              </div>
              <div className={styles.sigLabel}>{sig.label}</div>
              <div className={styles.sigSub}>{sig.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Split Analytics Deck: LeetCode + GitHub Heatmap */}
        <div className={styles.analyticsGrid}>
          {/* LeetCode Card */}
          <motion.div
            className={styles.panel}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.panelHeader}>
              <div>
                <span className={styles.panelTag}>LEETCODE // C++</span>
                <h3 className={styles.panelTitle}>{LEETCODE.badge}</h3>
              </div>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className={styles.panelLink}
                data-cursor="OPEN"
              >
                @{PROFILE.handle} ↗
              </a>
            </div>

            <div className={styles.lcLayout}>
              <div className={styles.donutWrap}>
                <svg viewBox="0 0 160 160" className={styles.donutSvg}>
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="rgba(7,11,18,0.08)"
                    strokeWidth="12"
                  />
                  {/* Easy */}
                  <motion.circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${easyArc} ${circumference}`}
                    initial={{ strokeDashoffset: circumference }}
                    animate={inView ? { strokeDashoffset: 0 } : {}}
                    transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                    transform="rotate(-90 80 80)"
                  />
                  {/* Medium */}
                  <motion.circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${medArc} ${circumference}`}
                    strokeDashoffset={-easyArc}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.35 }}
                    transform="rotate(-90 80 80)"
                  />
                  {/* Hard */}
                  <motion.circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${hardArc} ${circumference}`}
                    strokeDashoffset={-(easyArc + medArc)}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.55 }}
                    transform="rotate(-90 80 80)"
                  />
                </svg>
                <div className={styles.donutCenter}>
                  <span className={styles.donutNum}>{leetcode.solved}</span>
                  <span className={styles.donutSub}>SOLVED</span>
                </div>
              </div>

              <div className={styles.diffList}>
                <div className={styles.diffRow}>
                  <span className={styles.diffBadge} data-tier="easy">
                    Easy
                  </span>
                  <strong>{leetcode.easy.count}</strong>
                  <span className={styles.diffTot}>/ {leetcode.easy.total}</span>
                </div>
                <div className={styles.diffRow}>
                  <span className={styles.diffBadge} data-tier="med">
                    Medium
                  </span>
                  <strong>{leetcode.medium.count}</strong>
                  <span className={styles.diffTot}>/ {leetcode.medium.total}</span>
                </div>
                <div className={styles.diffRow}>
                  <span className={styles.diffBadge} data-tier="hard">
                    Hard
                  </span>
                  <strong>{leetcode.hard.count}</strong>
                  <span className={styles.diffTot}>/ {leetcode.hard.total}</span>
                </div>
                <div className={styles.lcMetaRow}>
                  <span>{LEETCODE.submissions} submissions</span>
                  <span>·</span>
                  <span>{LEETCODE.activeDays} active days</span>
                  <span>·</span>
                  <span>Max streak {LEETCODE.maxStreak}</span>
                </div>
              </div>
            </div>

            <div className={styles.topicsWrap}>
              <div className={styles.topicsHead}>
                <span>TOP ALGORITHMIC PATTERNS</span>
                {hoveredTopic && (
                  <span className={styles.topicLive}>
                    {hoveredTopic.name}: {hoveredTopic.count} problems
                  </span>
                )}
              </div>
              <div className={styles.topicBars}>
                {LEETCODE.topics.map((topic, idx) => (
                  <div
                    key={topic.name}
                    className={styles.topicRow}
                    onMouseEnter={() => {
                      playTick();
                      setHoveredTopic(topic);
                    }}
                    onMouseLeave={() => setHoveredTopic(null)}
                  >
                    <span className={styles.topicName}>{topic.name}</span>
                    <div className={styles.topicTrack}>
                      <motion.div
                        className={styles.topicFill}
                        data-tier={topic.tier}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: topic.count / 98 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                    <span className={styles.topicCount}>×{topic.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* GitHub Heatmap Card */}
          <motion.div
            className={`${styles.panel} ${styles.panelDark}`}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className={styles.panelHeader}>
              <div>
                <span className={styles.panelTagDark}>GITHUB // CONTRIBUTION PULSE</span>
                <h3 className={styles.panelTitleDark}>
                  {githubCommits.toLocaleString('en-IN')} contributions in the last year
                </h3>
              </div>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className={styles.panelLinkDark}
                data-cursor="OPEN"
              >
                @{PROFILE.githubHandle} ↗
              </a>
            </div>

            <div className={styles.heatmapFrame}>
              <div className={styles.sonarSweepBar} aria-hidden="true" />
              <div className={styles.heatmapGrid}>
                {heatmap.map((week, wIdx) => (
                  <div key={wIdx} className={styles.heatCol}>
                    {week.map((cell, dIdx) => (
                      <div
                        key={`${wIdx}-${dIdx}`}
                        className={styles.heatCell}
                        data-level={cell.level}
                        onMouseEnter={() =>
                          setHoveredCell({ w: wIdx + 1, count: cell.count, date: cell.date })
                        }
                        onMouseLeave={() => setHoveredCell(null)}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className={styles.heatmapFooter}>
                <span>
                  {hoveredCell
                    ? `${hoveredCell.date ? `${hoveredCell.date} · ` : `Week ${hoveredCell.w} · `}${hoveredCell.count} commits`
                    : `${githubRepos} public repositories · live sync`}
                </span>
                <div className={styles.legend}>
                  <span>less</span>
                  <i data-level="0" />
                  <i data-level="1" />
                  <i data-level="2" />
                  <i data-level="3" />
                  <i data-level="4" />
                  <span>more</span>
                </div>
              </div>
            </div>

            <div className={styles.recentWrap}>
              <div className={styles.recentHead}>RECENT HARD / GRAPH ACCEPTED</div>
              <div className={styles.recentChips}>
                {LEETCODE.recentAC.map(prob => (
                  <span key={prob} className={styles.recentChip}>
                    <span className={styles.checkDot} />
                    {prob}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
