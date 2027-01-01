import { useId } from 'react';
import { classes } from '~/utils/style';
import { forwardRef } from 'react';
import styles from './monogram.module.css';

export const Monogram = forwardRef(({ className, ...props }, ref) => {
  const id = useId();
  return (
    <svg
      aria-hidden
      className={classes(styles.monogram, className)}
      width="44"
      height="44"
      viewBox="0 0 64 64"
      ref={ref}
      id={id}
      {...props}
    >
      <polygon
        points="10,7 54,4 60,32 52,58 10,60 4,32"
        fill="#FF2257"
        stroke="#0A0914"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <polygon
        points="7,4 51,7 56,32 49,55 7,57 1,32"
        fill="#FFDE00"
        stroke="#0A0914"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M43 18 L24 18 L21 30 L40 32 L38 46 L19 46"
        fill="none"
        stroke="#0A0914"
        strokeWidth="6.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M35 10 L27 32 L36 32 L27 54"
        fill="none"
        stroke="#FF2257"
        strokeWidth="3.2"
      />
    </svg>
  );
});
