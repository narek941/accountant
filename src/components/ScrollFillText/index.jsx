import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

// Paragraph whose words darken one by one as the reader scrolls past it.
const ScrollFillText = ({ text, className }) => {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const words = String(text || '').split(/\s+/).filter(Boolean);

  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when the block's top reaches 85% of the viewport, 1 when its
      // bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const total = rect.height + (start - end);
      const value = (start - rect.top) / total;
      setProgress(Math.max(0, Math.min(1, value)));
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const lit = Math.round(progress * words.length);

  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span
            // eslint-disable-next-line react/no-array-index-key
            key={`${word}-${index}`}
            style={{
              opacity: index < lit ? 1 : 0.22,
              transition: 'opacity 0.35s ease',
            }}
          >
            {word}{' '}
          </span>
        ))}
      </span>
    </p>
  );
};

ScrollFillText.propTypes = {
  text: PropTypes.string,
  className: PropTypes.string,
};

ScrollFillText.defaultProps = {
  text: '',
  className: '',
};

export default ScrollFillText;
