import { forwardRef } from 'react';
import styles from './visually-hidden.module.css';

export const VisuallyHidden = forwardRef(
  (
    { className, showOnFocus, as: Component = 'span', children, visible, ...rest },
    ref
  ) => {
    const cls = [styles.hidden, className].filter(Boolean).join(' ');
    return (
      <Component
        className={cls}
        data-hidden={!visible && !showOnFocus}
        data-show-on-focus={showOnFocus}
        ref={ref}
        {...rest}
      >
        {children}
      </Component>
    );
  }
);
