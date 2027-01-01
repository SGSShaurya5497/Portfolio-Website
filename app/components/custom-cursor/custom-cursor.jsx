import { useEffect, useRef, useState } from 'react';
import styles from './custom-cursor.module.css';

export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [pulses, setPulses] = useState([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    setEnabled(true);
    document.body.dataset.customCursor = 'true';

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target?.closest?.('a, button, [data-cursor], input, textarea');
      if (target) {
        setHovering(true);
        setLabel(target.getAttribute('data-cursor') || '');
      } else {
        setHovering(false);
        setLabel('');
      }
    };

    const handleDown = e => {
      const id = Date.now() + Math.random();
      setPulses(prev => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setPulses(prev => prev.filter(p => p.id !== id));
      }, 650);
    };

    const handleLeave = () => {
      mouseX = -200;
      mouseY = -200;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      delete document.body.dataset.customCursor;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className={styles.layer} aria-hidden="true">
      <div
        ref={ringRef}
        className={`${styles.ring} ${hovering ? styles.ringHover : ''} ${
          label ? styles.ringLabeled : ''
        }`}
      >
        {label ? <span className={styles.label}>{label}</span> : null}
      </div>
      <div
        ref={dotRef}
        className={`${styles.dot} ${hovering ? styles.dotHover : ''}`}
      />
      {pulses.map(pulse => (
        <span
          key={pulse.id}
          className={styles.pulse}
          style={{ left: pulse.x, top: pulse.y }}
        />
      ))}
    </div>
  );
}
