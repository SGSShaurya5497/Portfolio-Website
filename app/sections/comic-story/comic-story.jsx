import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { STORY_PANELS } from '~/data/portfolio';
import { playPageFlip, playPow, playTick } from '~/utils/sfx';
import styles from './comic-story.module.css';

const IMPACT_WORDS = ['ZAP!', 'POW!', 'PING!', 'SHIP!', 'SNAP!', 'LOCK!'];

function clamp(v, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

/* 100% original pure-SVG animated comic panels — ZERO AI images, ZERO copyrighted art */
function ComicArtScene({ id, accent }) {
  if (id === 'act-01') {
    return (
      <div className={styles.artWrap} style={{ background: '#171333' }}>
        <div className={styles.artSunburst} style={{ '--burst': '#ffde0026' }} />
        <svg viewBox="0 0 800 450" className={styles.artSvg} aria-hidden="true">
          <g stroke="#0a0914" strokeWidth="4">
            {/* Radial Lightning */}
            <polygon points="180,260 280,120 250,180 350,90 290,220 220,250" fill="#00F0FF" />
            <polygon points="560,240 480,110 530,175 430,80 510,220" fill="#FFDE00" />
            {/* Desk / Keyboard Slab */}
            <polygon points="110,330 690,330 740,420 60,420" fill="#FF2257" />
            <polygon points="180,300 620,300 660,365 140,365" fill="#FFFDF7" />
            {/* Keys */}
            {[0, 1, 2, 3, 4, 5, 6].map(k => (
              <rect
                key={k}
                x={195 + k * 60}
                y={316}
                width="46"
                height="18"
                rx="3"
                fill={k === 3 ? '#FFDE00' : '#00F0FF'}
              />
            ))}
            {/* Floating Code Window */}
            <rect x="240" y="76" width="320" height="175" rx="6" fill="#FFFDF7" />
            <rect x="240" y="76" width="320" height="32" fill="#0A0914" />
            <circle cx="264" cy="92" r="6" fill="#FF2257" />
            <circle cx="284" cy="92" r="6" fill="#FFDE00" />
            <circle cx="304" cy="92" r="6" fill="#2EFFA8" />
            <text x="266" y="152" fontFamily="JetBrains Mono" fontSize="22" fontWeight="700" fill="#0A0914" stroke="none">
              $ whoami
            </text>
            <text x="266" y="190" fontFamily="JetBrains Mono" fontSize="20" fontWeight="700" fill="#FF2257" stroke="none">
              shaurya@dtu // 02:14
            </text>
            <text x="266" y="224" fontFamily="JetBrains Mono" fontSize="18" fontWeight="700" fill="#0088A8" stroke="none">
              &gt; building real systems_
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (id === 'act-02') {
    return (
      <div className={styles.artWrap} style={{ background: '#FF2257' }}>
        <div className={styles.artSunburst} style={{ '--burst': '#FFDE0044' }} />
        <svg viewBox="0 0 800 450" className={styles.artSvg} aria-hidden="true">
          <g stroke="#0a0914" strokeWidth="4">
            {/* Exploding comic shards */}
            <polygon points="80,80 260,150 180,240" fill="#00F0FF" />
            <polygon points="720,70 540,140 620,250" fill="#FFDE00" />
            <polygon points="100,360 280,290 220,400" fill="#FFFDF7" />
            <polygon points="700,365 520,285 600,410" fill="#00F0FF" />
            {/* Center Impact Star */}
            <polygon
              points="400,50 445,155 565,120 495,215 615,270 480,295 495,400 400,325 305,400 320,295 185,270 305,215 235,120 355,155"
              fill="#FFDE00"
            />
            <polygon
              points="400,98 430,175 510,155 462,218 535,255 452,272 460,342 400,290 340,342 348,272 265,255 338,218 290,155 370,175"
              fill="#FFFDF7"
            />
            <text
              x="400"
              y="222"
              textAnchor="middle"
              fontFamily="Dela Gothic One"
              fontSize="52"
              fill="#0A0914"
              stroke="none"
            >
              1,067
            </text>
            <text
              x="400"
              y="264"
              textAnchor="middle"
              fontFamily="JetBrains Mono"
              fontSize="20"
              fontWeight="700"
              fill="#FF2257"
              stroke="none"
            >
              COMMITS · 33 REPOS
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (id === 'act-03') {
    return (
      <div className={styles.artWrap} style={{ background: '#0F2E28' }}>
        <div className={styles.artSunburst} style={{ '--burst': '#2EFFA822' }} />
        <svg viewBox="0 0 800 450" className={styles.artSvg} aria-hidden="true">
          <g stroke="#0a0914" strokeWidth="4">
            {/* Phone Frame */}
            <rect x="290" y="55" width="220" height="340" rx="22" fill="#FFFDF7" />
            <rect x="308" y="88" width="184" height="270" rx="8" fill="#171333" />
            {/* Face scan brackets */}
            <path d="M342 150 L342 126 L366 126 M434 126 L458 126 L458 150 M342 252 L342 276 L366 276 M434 276 L458 276 L458 252" fill="none" stroke="#2EFFA8" strokeWidth="6" />
            <polygon points="400,148 434,174 426,232 400,256 374,232 366,174" fill="rgba(46,255,168,0.22)" stroke="#2EFFA8" strokeWidth="3" />
            {/* Scan laser */}
            <line x1="322" y1="204" x2="478" y2="204" stroke="#FFDE00" strokeWidth="5" />
            {/* Side Comic Badge */}
            <rect x="64" y="135" width="185" height="90" rx="4" fill="#FFDE00" transform="rotate(-5 156 180)" />
            <text x="156" y="176" textAnchor="middle" fontFamily="Dela Gothic One" fontSize="24" fill="#0A0914" stroke="none" transform="rotate(-5 156 180)">
              30+ USERS
            </text>
            <text x="156" y="206" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700" fill="#0A0914" stroke="none" transform="rotate(-5 156 180)">
              ON PLAY STORE
            </text>
            <rect x="552" y="160" width="185" height="84" rx="4" fill="#2EFFA8" transform="rotate(4 644 202)" />
            <text x="644" y="198" textAnchor="middle" fontFamily="Dela Gothic One" fontSize="20" fill="#0A0914" stroke="none" transform="rotate(4 644 202)">
              QR + FACE ID
            </text>
            <text x="644" y="226" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fontWeight="700" fill="#0A0914" stroke="none" transform="rotate(4 644 202)">
              FASTAPI · DOCKER
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (id === 'act-04') {
    return (
      <div className={styles.artWrap} style={{ background: '#07243D' }}>
        <div className={styles.artSunburst} style={{ '--burst': '#00F0FF22' }} />
        <svg viewBox="0 0 800 450" className={styles.artSvg} aria-hidden="true">
          <g stroke="#0a0914" strokeWidth="3">
            {/* Sonar Rings */}
            <circle cx="400" cy="225" r="190" fill="none" stroke="#00F0FF" strokeWidth="3" strokeDasharray="10 8" />
            <circle cx="400" cy="225" r="130" fill="rgba(0,240,255,0.12)" stroke="#00F0FF" strokeWidth="4" />
            <circle cx="400" cy="225" r="70" fill="rgba(0,240,255,0.18)" stroke="#00F0FF" strokeWidth="3" />
            {/* Sweep Cone */}
            <path d="M400 225 L560 95 A210 210 0 0 1 600 265 Z" fill="rgba(0,240,255,0.34)" stroke="#00F0FF" />
            {/* Debris Mesh Target */}
            <rect x="442" y="138" width="112" height="72" fill="rgba(255,34,87,0.28)" stroke="#FF2257" strokeWidth="5" />
            <path d="M452 152 L544 198 M452 198 L544 152 M498 138 L498 210" stroke="#FFDE00" strokeWidth="3" />
            {/* Alert Callout */}
            <rect x="86" y="148" width="215" height="78" fill="#FFDE00" stroke="#0a0914" strokeWidth="4" transform="rotate(-4 193 187)" />
            <text x="193" y="185" textAnchor="middle" fontFamily="Dela Gothic One" fontSize="21" fill="#0A0914" stroke="none" transform="rotate(-4 193 187)">
              NET DETECTED!
            </text>
            <text x="193" y="212" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700" fill="#FF2257" stroke="none" transform="rotate(-4 193 187)">
              SIDE-SCAN SONAR · CV
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (id === 'act-05') {
    return (
      <div className={styles.artWrap} style={{ background: '#FFDE00' }}>
        <div className={styles.artSunburst} style={{ '--burst': '#FF225728' }} />
        <svg viewBox="0 0 800 450" className={styles.artSvg} aria-hidden="true">
          <g stroke="#0a0914" strokeWidth="5">
            {/* Interlocking Gears */}
            <circle cx="230" cy="230" r="110" fill="#00F0FF" strokeDasharray="24 14" />
            <circle cx="230" cy="230" r="46" fill="#FFFDF7" />
            <circle cx="570" cy="220" r="110" fill="#FF2257" strokeDasharray="24 14" />
            <circle cx="570" cy="220" r="46" fill="#FFFDF7" />
            {/* Center Comic Power Card */}
            <polygon points="270,115 530,98 518,336 258,350" fill="#0A0914" />
            <text x="394" y="212" textAnchor="middle" fontFamily="Dela Gothic One" fontSize="54" fill="#FFDE00" stroke="none">
              193 LC
            </text>
            <text x="394" y="254" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="18" fontWeight="700" fill="#00F0FF" stroke="none">
              52E · 117M · 24H · C++
            </text>
            <text x="394" y="294" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="16" fontWeight="700" fill="#FF2257" stroke="none">
              50 DAYS BADGE 2026
            </text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className={styles.artWrap} style={{ background: 'linear-gradient(180deg, #FF7B54 0%, #FFDE00 58%, #FFF3D6 100%)' }}>
      <div className={styles.artSunburst} style={{ '--burst': '#FFFFFF44' }} />
      <svg viewBox="0 0 800 450" className={styles.artSvg} aria-hidden="true">
        <g stroke="#0a0914" strokeWidth="4">
          {/* Rising Sun */}
          <circle cx="400" cy="260" r="120" fill="#FFFDF7" />
          {/* Stylized Delhi Skyline (Lotus + Domes + Towers) */}
          <path d="M0 370 L90 370 L90 250 L150 250 L150 370 L230 370 L230 290 A40 40 0 0 1 310 290 L310 370 L345 370 C360 280 400 220 400 220 C400 220 440 280 455 370 L500 370 L500 205 L560 205 L560 370 L615 370 L615 265 L685 265 L685 370 L800 370 L800 450 L0 450 Z" fill="#171333" />
          {/* Headline */}
          <text
            x="400"
            y="128"
            textAnchor="middle"
            fontFamily="Dela Gothic One"
            fontSize="44"
            fill="#0A0914"
            stroke="#FFFDF7"
            strokeWidth="2.5"
          >
            NEXT CHAPTER: DTU ’29
          </text>
          <rect x="240" y="388" width="320" height="40" fill={accent || '#00F0FF'} />
          <text x="400" y="416" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="16" fontWeight="700" fill="#0A0914" stroke="none">
            SEEKING SWE INTERNSHIP
          </text>
        </g>
      </svg>
    </div>
  );
}

export function ComicStory() {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [fastScroll, setFastScroll] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [impact, setImpact] = useState(null);
  const lastPRef = useRef(0);
  const velTimerRef = useRef(null);

  const lastIdxRef = useRef(0);
  const [flipDir, setFlipDir] = useState(1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const total = STORY_PANELS.length;
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = track.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const p = clamp(-rect.top / scrollable, 0, 1);
        const delta = Math.abs(p - lastPRef.current);
        lastPRef.current = p;

        setProgress(p);
        const idx = Math.min(total - 1, Math.floor(p * total));
        if (idx !== lastIdxRef.current) {
          setFlipDir(idx > lastIdxRef.current ? 1 : -1);
          lastIdxRef.current = idx;
          playPageFlip();
          setActiveIdx(idx);
        }

        if (delta > 0.008) {
          setFastScroll(true);
          clearTimeout(velTimerRef.current);
          velTimerRef.current = setTimeout(() => setFastScroll(false), 180);
        }
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(velTimerRef.current);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const jumpTo = idx => {
    const clamped = Math.max(0, Math.min(STORY_PANELS.length - 1, idx));
    setFlipDir(clamped >= activeIdx ? 1 : -1);
    playPageFlip();
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetP = (clamped + 0.35) / STORY_PANELS.length;
    window.scrollTo({ top: top + scrollable * targetP, behavior: 'smooth' });
  };

  const handlePointerMove = e => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: ny * -4.5, ry: nx * 5.5 });
  };

  const handleStageClick = e => {
    if (e.target.closest('button')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const word = IMPACT_WORDS[Math.floor(Math.random() * IMPACT_WORDS.length)];
    playPow();
    const id = Date.now();
    setImpact({ id, x, y, word });
    setTimeout(() => {
      setImpact(curr => (curr?.id === id ? null : curr));
    }, 520);
  };

  const panel = STORY_PANELS[activeIdx];

  return (
    <section id="story" className={styles.section}>
      {/* Comic Issue Header Bumper */}
      <div className={styles.bumper}>
        <div className={styles.halftoneBg} aria-hidden="true" />
        <div className={styles.bumperInner}>
          <span className={styles.kicker}>CHAPTER 01 // INTERACTIVE COMIC STORY</span>
          <h2 className={styles.bumperTitle}>
            ORIGIN <span className={styles.bumperAccent}>ISSUE #01</span>
          </h2>
          <p className={styles.bumperCopy}>
            Scroll through to flip each action panel — tilt with your mouse, or{' '}
            <strong>click anywhere inside the page</strong> to stamp a comic impact burst.
          </p>
        </div>
      </div>

      {/* Sticky Scroll-Scrubbed Comic Spread */}
      <div ref={trackRef} className={styles.track}>
        <div
          className={`${styles.stage} ${impact ? styles.impactFlash : ''}`}
          style={{ '--panel-accent': panel.accent }}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          onClick={handleStageClick}
          data-cursor="POW!"
        >
          <div className={styles.stageHalftone} aria-hidden="true" />
          <svg
            className={`${styles.speedLines} ${fastScroll ? styles.speedActive : ''}`}
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i / 24) * Math.PI * 2;
              const x1 = 600 + Math.cos(angle) * 290;
              const y1 = 350 + Math.sin(angle) * 190;
              const x2 = 600 + Math.cos(angle) * 760;
              const y2 = 350 + Math.sin(angle) * 520;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={i % 3 === 0 ? '#FF2257' : 'rgba(10,9,20,0.28)'}
                  strokeWidth={i % 4 === 0 ? 4 : 2}
                />
              );
            })}
          </svg>

          {/* Click Impact Shockwave */}
          <AnimatePresence>
            {impact && (
              <motion.div
                key={impact.id}
                className={styles.impactBurst}
                style={{ left: impact.x, top: impact.y }}
                initial={{ scale: 0.35, opacity: 0, rotate: -14 }}
                animate={{ scale: 1.15, opacity: 1, rotate: -4 }}
                exit={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className={styles.impactRing} />
                <span className={styles.impactWord}>{impact.word}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Issue HUD */}
          <div className={styles.topHud}>
            <span className={styles.issuePill}>
              <i style={{ background: panel.accent }} />
              {panel.tag}
            </span>
            <span className={styles.panelCounter}>
              PANEL {panel.num} / 0{STORY_PANELS.length}
            </span>
          </div>

          {/* Center Panel + Clean Non-Overlapping Caption Deck */}
          <div className={styles.panelColumn}>
            <div
              className={styles.mainFrameOuter}
              style={{
                transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(${panel.tilt}deg)`,
              }}
            >
              <AnimatePresence mode="wait" custom={flipDir}>
                <motion.div
                  key={panel.id}
                  className={styles.mainFrame}
                  style={{ transformOrigin: flipDir >= 0 ? 'left center' : 'right center' }}
                  initial={{
                    rotateY: flipDir >= 0 ? 78 : -78,
                    opacity: 0.25,
                    scale: 0.96,
                  }}
                  animate={{
                    rotateY: 0,
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    rotateY: flipDir >= 0 ? -92 : 92,
                    opacity: 0.15,
                    scale: 0.95,
                  }}
                  transition={{ duration: 0.92, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ComicArtScene id={panel.id} accent={panel.accent} />
                  <motion.div
                    className={styles.pageCurlShade}
                    initial={{ opacity: 0.58 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.85 }}
                    aria-hidden="true"
                  />
                  <div className={styles.panelInkFrame} aria-hidden="true" />
                  <div className={styles.pageSpine} aria-hidden="true" />
                </motion.div>
              </AnimatePresence>

              {/* Floating SFX Pop Badge */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`sfx-${panel.id}`}
                  className={styles.sfxBadge}
                  style={{ background: panel.accent }}
                  initial={{ scale: 0.4, opacity: 0, rotate: 14 }}
                  animate={{ scale: 1, opacity: 1, rotate: 6 }}
                  exit={{ scale: 1.3, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                >
                  {panel.sfx}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean Docked Speech & Title Bar BELOW Panel (ZERO OVERLAP!) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`cap-${panel.id}`}
                className={styles.dockCaption}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <div className={styles.dockLeft}>
                  <span className={styles.dockTitle}>{panel.title}</span>
                  <span className={styles.dockSub}>{panel.sub}</span>
                </div>
                <p className={styles.dockBubble}>{panel.bubble}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Issue Strip Scrubber */}
          <div className={styles.bottomHud}>
            <div className={styles.navBtns}>
              <button
                type="button"
                className={styles.stepBtn}
                disabled={activeIdx === 0}
                onClick={() => jumpTo(activeIdx - 1)}
                data-cursor="PREV"
              >
                ← Prev
              </button>
              <div className={styles.dots}>
                {STORY_PANELS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`${styles.dotBtn} ${idx === activeIdx ? styles.dotActive : ''}`}
                    onClick={() => jumpTo(idx)}
                    onMouseEnter={() => playTick()}
                    style={idx === activeIdx ? { background: p.accent } : {}}
                    data-cursor={`#${p.num}`}
                  >
                    <span>{p.num}</span>
                    <em className={styles.dotLbl}>{p.title}</em>
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={styles.stepBtn}
                disabled={activeIdx === STORY_PANELS.length - 1}
                onClick={() => jumpTo(activeIdx + 1)}
                data-cursor="NEXT"
              >
                Next →
              </button>
            </div>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
