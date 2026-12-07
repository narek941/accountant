import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

import useInView from '../../hooks/useInView';

// Counts up from 0 to `value` the first time it scrolls into view.
const Counter = ({ value, decimals, suffix, duration, className }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.5 });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const reduce =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setCurrent(value);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setCurrent(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      <span aria-hidden="true">
        {current.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
};

Counter.propTypes = {
  value: PropTypes.number.isRequired,
  decimals: PropTypes.number,
  suffix: PropTypes.string,
  duration: PropTypes.number,
  className: PropTypes.string,
};

Counter.defaultProps = {
  decimals: 0,
  suffix: '',
  duration: 1600,
  className: '',
};

export default Counter;
