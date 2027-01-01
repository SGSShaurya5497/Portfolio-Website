import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '~/data/portfolio';
import { playPing, playTick } from '~/utils/sfx';
import styles from './hero-section.module.css';

const TERMINAL_COMMANDS = {
  whoami: [
    'shaurya — B.Tech Math & Computing @ DTU (2025–2029)',
    'Founder @ Gymward · Member @ Society of Robotics, DTU',
    'Motto: "Credibility Matters."',
  ],
  stats: [
    'GitHub   → 1,067 contributions (past year) · 33 repos',
    'LeetCode → 193 solved (52E / 117M / 24H) · C++ · 50 Days Badge',
    'LinkedIn → 1,451 followers · 500+ connections',
    'Gymward  → Live on Google Play · 1 gym · 30+ members',
  ],
  projects: [
    '01. Gymward    [React, TS, FastAPI, Postgres, Docker, Capacitor]',
    '02. GhostNet   [Next.js, FastAPI, Side-Scan Sonar CV]',
    '03. Arb        [TypeScript, ETF spread bps & z-score tracker]',
    '04. Briefing   [AI tile visualizer · React, Node, Postgres]',
    '05. PillChain  [Solidity, Hardhat, React]',
    '06. InfraDAO   [IPFS, FastAPI, Leaflet]',
  ],
  stack: [
    'Langs   → C, C++, Python, TypeScript, JS, Rust, Solidity',
    'Backend → FastAPI, Node.js, PostgreSQL, Redis, Prisma',
    'AI / CV → scikit-learn, TensorFlow, Keras, HF Agents',
    'Infra   → Docker, Git, Vercel, Render, Capacitor, Linux',
  ],
  contact: [
    `Email    → ${PROFILE.email}`,
    `Phone    → ${PROFILE.phone}`,
    `GitHub   → github.com/${PROFILE.githubHandle}`,
    `LinkedIn → linkedin.com/in/${PROFILE.handle}`,
  ],
  help: [
    'Available commands: whoami, stats, projects, stack, contact, clear',
    'Tip: click any command chip below or type your own.',
  ],
};

function SonarCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let mouse = { x: -1000, y: -1000, active: false };
    let t = 0;

    const particles = [];
    const ripples = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const count = Math.min(72, Math.max(30, Math.floor((width * height) / 22000)));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: Math.random() * 1.8 + 0.8,
          hue: i % 5 === 0 ? '#FF5E3A' : i % 3 === 0 ? '#34D399' : '#22E5FF',
        });
      }
    };

    const onMove = e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onLeave = () => {
      mouse.active = false;
    };

    const onClick = e => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 0, maxR: Math.max(width, height) * 0.42 });
    };

    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Subtle concentric radar arcs from bottom-right focal point
      const cx = width * 0.72;
      const cy = height * 0.46;
      const pulseR = ((t * 140) % 560) + 60;
      ctx.save();
      ctx.strokeStyle = 'rgba(34, 229, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let ring = 1; ring <= 4; ring++) {
        ctx.beginPath();
        ctx.arc(cx, cy, ring * 135, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = `rgba(34, 229, 255, ${Math.max(0, 0.16 * (1 - pulseR / 620))})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Click comic starburst ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 7.5;
        const alpha = Math.max(0, 0.4 * (1 - rp.r / rp.maxR));
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 34, 87, ${alpha})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        if (rp.r >= rp.maxR) ripples.splice(i, 1);
      }

      // Particles + connecting constellation lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 1) {
              const force = (140 - dist) / 140;
              p.x += (dx / dist) * force * 1.4;
              p.y += (dy / dist) * force * 1.4;
            }
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#FF2257' : '#0A0914';
        ctx.globalAlpha = 0.28;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = '#0A0914';
            ctx.globalAlpha = (1 - d / 130) * 0.14;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onClick, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}

export function HeroSection({ onOpenResume, liveStats }) {
  const commits = liveStats?.githubCommits || 1067;
  const lcSolved = liveStats?.leetcode?.solved || 193;
  const repos = liveStats?.githubRepos || 33;
  const [roleIdx, setRoleIdx] = useState(0);
  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState([
    { cmd: 'whoami', lines: TERMINAL_COMMANDS.whoami },
    { cmd: 'stats', lines: TERMINAL_COMMANDS.stats.slice(0, 2) },
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx(prev => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const runCommand = raw => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    playTick();
    if (cmd === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    }
    const output = TERMINAL_COMMANDS[cmd] || [
      `command not found: ${cmd}. Try: whoami, stats, projects, stack, contact, clear`,
    ];
    setHistory(prev => [...prev.slice(-2), { cmd, lines: output }]);
    setCmdInput('');
  };

  const scrollTo = id => {
    playPing(560, 0.05);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const firstLetters = PROFILE.firstName.split('');
  const lastLetters = PROFILE.lastName.split('');

  return (
    <section id="intro" className={styles.hero}>
      <SonarCanvas />
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.topMeta}>
          <motion.div
            className={styles.statusPill}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.95 }}
          >
            <span className={styles.liveDot} />
            <span>{PROFILE.status}</span>
          </motion.div>

          <motion.div
            className={styles.coord}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
          >
            28.7495° N, 77.1183° E · {PROFILE.location.toUpperCase()}
          </motion.div>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.leftCol}>
            <div className={styles.roleWrap}>
              <span className={styles.rolePrefix}>//</span>
              <div className={styles.roleViewport}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIdx}
                    className={styles.roleText}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {PROFILE.rotatingRoles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <h1 className={styles.headline} aria-label={PROFILE.fullName}>
              <span className={styles.nameRow}>
                {firstLetters.map((ch, idx) => (
                  <motion.span
                    key={`f-${idx}`}
                    className={styles.char}
                    initial={{ y: 80, opacity: 0, rotateX: -65 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.85 + idx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              <span className={`${styles.nameRow} ${styles.nameAccent}`}>
                {lastLetters.map((ch, idx) => (
                  <motion.span
                    key={`l-${idx}`}
                    className={styles.char}
                    initial={{ y: 80, opacity: 0, rotateX: -65 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 1.0 + idx * 0.038,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              className={styles.lead}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.25 }}
            >
              Second-year Mathematics &amp; Computing student at{' '}
              <span className={styles.highlight}>DTU</span> building full-stack products,
              computer vision pipelines, and systems software.{' '}
              <em className={styles.serifNote}>Credibility matters.</em>
            </motion.p>

            <motion.div
              className={styles.ctaRow}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.38 }}
            >
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => scrollTo('projects')}
                data-cursor="WORK"
              >
                <span>Inspect Builds</span>
                <span className={styles.btnArrow}>→</span>
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => scrollTo('story')}
                data-cursor="READ"
              >
                <span>Read the Story</span>
                <span className={styles.btnArrow}>↓</span>
              </button>
              <button
                type="button"
                className={styles.ghostBtn}
                onClick={() => {
                  playPing(620, 0.05);
                  onOpenResume?.();
                }}
                data-cursor="CV"
              >
                Resume
              </button>
            </motion.div>

            <motion.div
              className={styles.telemetryStrip}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <div className={styles.teleItem}>
                <span className={styles.teleVal} style={{ color: 'var(--sig-emerald)' }}>
                  {commits.toLocaleString('en-IN')}
                </span>
                <span className={styles.teleLbl}>commits / yr</span>
              </div>
              <div className={styles.teleDivider} />
              <div className={styles.teleItem}>
                <span className={styles.teleVal} style={{ color: 'var(--sig-cyan)' }}>
                  {lcSolved}
                </span>
                <span className={styles.teleLbl}>LeetCode solved</span>
              </div>
              <div className={styles.teleDivider} />
              <div className={styles.teleItem}>
                <span className={styles.teleVal} style={{ color: 'var(--sig-ember)' }}>
                  30+
                </span>
                <span className={styles.teleLbl}>Gymward users</span>
              </div>
              <div className={styles.teleDivider} />
              <div className={styles.teleItem}>
                <span className={styles.teleVal}>{repos}</span>
                <span className={styles.teleLbl}>GitHub repos</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            className={styles.rightCol}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.terminal}>
              <div className={styles.termHeader}>
                <div className={styles.termDots}>
                  <span />
                  <span />
                  <span />
                </div>
                <span className={styles.termTitle}>shaurya@dtu:~ / portfolio</span>
                <span className={styles.termBadge}>LIVE</span>
              </div>

              <div className={styles.termBody}>
                {history.map((entry, idx) => (
                  <div key={`${entry.cmd}-${idx}`} className={styles.termBlock}>
                    <div className={styles.termPrompt}>
                      <span className={styles.promptSymbol}>$</span> {entry.cmd}
                    </div>
                    {entry.lines.map((line, i) => (
                      <div key={i} className={styles.termOut}>
                        {line}
                      </div>
                    ))}
                  </div>
                ))}

                <form
                  className={styles.termInputRow}
                  onSubmit={e => {
                    e.preventDefault();
                    runCommand(cmdInput);
                  }}
                >
                  <span className={styles.promptSymbol}>$</span>
                  <input
                    type="text"
                    value={cmdInput}
                    onChange={e => setCmdInput(e.target.value)}
                    placeholder="type 'projects', 'stats', 'stack'..."
                    aria-label="Interactive terminal command input"
                    className={styles.termInput}
                    spellCheck={false}
                  />
                  <span className={styles.termCaret} aria-hidden="true" />
                </form>
              </div>

              <div className={styles.termChips}>
                {['whoami', 'stats', 'projects', 'stack', 'contact'].map(cmd => (
                  <button
                    key={cmd}
                    type="button"
                    className={styles.termChip}
                    onClick={() => runCommand(cmd)}
                    data-cursor="RUN"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.socialBar}>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
                data-cursor="GH"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
                data-cursor="IN"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
                data-cursor="LC"
              >
                LeetCode ↗
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        className={styles.scrollHint}
        onClick={() => scrollTo('story')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7 }}
        data-cursor="SCROLL"
      >
        <span className={styles.scrollLine}>
          <i />
        </span>
        <span>SCROLL TO READ THE STORY</span>
      </motion.button>
    </section>
  );
}
