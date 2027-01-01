import { Link } from '@remix-run/react';
import styles from './error.module.css';

export function Error({ error }) {
  const isNotFound = error?.status === 404;
  const code = isNotFound ? '404' : String(error?.status || 'ERR');
  const title = isNotFound ? 'ISSUE NOT FOUND!' : 'PLOT TWIST!';
  const desc = isNotFound
    ? 'Looks like this page was torn out of the comic book. Head back to the cover to keep reading.'
    : error?.statusText || error?.message || 'Something unexpected happened on this page.';

  return (
    <section className={styles.wrap}>
      <div className={styles.halftone} aria-hidden="true" />
      <div className={styles.card}>
        <span className={styles.kicker}>ERROR // {code}</span>
        <div className={styles.code}>{code}</div>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.desc}>{desc}</p>
        <Link to="/" className={styles.btn}>
          ← Back to Issue #01
        </Link>
      </div>
    </section>
  );
}
