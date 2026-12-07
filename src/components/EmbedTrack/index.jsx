import React, { useRef } from 'react';
import PropTypes from 'prop-types';

import { useInView } from 'hooks/index';

import styles from './EmbedTrack.scss';

import { ArrowIcon } from '../../icons';

// A horizontally scrolling row of social media embeds. The iframes load only
// when the row comes near the screen, so the page itself stays fast.
const EmbedTrack = ({
  items,
  dark,
  label,
  fallbackHref,
  fallbackText,
  toolbar,
}) => {
  const trackRef = useRef(null);
  const show = useInView(trackRef, { threshold: 0, rootMargin: '600px 0px' });

  const scroll = (direction) => {
    const node = trackRef.current;
    if (!node) return;
    const card = node.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 24 : 400;
    node.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div className={`${styles.wrapper} ${dark ? styles.dark : ''}`}>
      <div className={styles.controls}>
        {toolbar && <div className={styles.toolbar}>{toolbar}</div>}
        <button
          type="button"
          aria-label="Previous"
          className={`${styles.arrow} ${styles.arrow__prev}`}
          onClick={() => scroll(-1)}
        >
          <ArrowIcon />
        </button>
        <button
          type="button"
          aria-label="Next"
          className={styles.arrow}
          onClick={() => scroll(1)}
        >
          <ArrowIcon />
        </button>
      </div>
      <div className={styles.track} ref={trackRef}>
        {items.map(({ id, src, width, height }, index) => (
          <div
            key={id}
            className={styles.card}
            style={{ '--w': `${width}px`, '--h': `${height}px`, '--i': index }}
          >
            {show && (
              <iframe
                title={`${label} ${index + 1}`}
                src={src}
                width={width}
                height={height}
                loading="lazy"
                scrolling="no"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            )}
            <a
              className={styles.fallback}
              href={fallbackHref}
              target="_blank"
              rel="noreferrer"
            >
              {fallbackText}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

EmbedTrack.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      src: PropTypes.string,
      width: PropTypes.number,
      height: PropTypes.number,
    }),
  ).isRequired,
  dark: PropTypes.bool,
  label: PropTypes.string,
  fallbackHref: PropTypes.string,
  fallbackText: PropTypes.string,
  toolbar: PropTypes.node,
};

EmbedTrack.defaultProps = {
  dark: false,
  label: 'Post',
  fallbackHref: '#',
  fallbackText: '',
  toolbar: null,
};

export default EmbedTrack;
