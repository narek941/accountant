import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import useInView from '../../hooks/useInView';

const splitWords = (text, offset = 0) =>
  String(text || '')
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => (
      // eslint-disable-next-line react/no-array-index-key
      <React.Fragment key={`${word}-${index}`}>
        <span className="reveal-word" style={{ '--i': index + offset }}>
          {word}
        </span>{' '}
      </React.Fragment>
    ));

// Heading whose words rise in one after another; `accent` is set in the
// italic serif face, like the highlighted words of the reference layout.
const RevealText = ({ as: Tag, text, accent, className }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.3 });
  const count = String(text || '').split(/\s+/).filter(Boolean).length;

  return (
    <Tag
      ref={ref}
      aria-label={[text, accent].filter(Boolean).join(' ')}
      className={classNames(className, { 'is-visible': inView })}
    >
      <span aria-hidden="true">
        {splitWords(text)}
        {accent && <em>{splitWords(accent, count)}</em>}
      </span>
    </Tag>
  );
};

RevealText.propTypes = {
  as: PropTypes.elementType,
  text: PropTypes.string,
  accent: PropTypes.string,
  className: PropTypes.string,
};

RevealText.defaultProps = {
  as: 'h2',
  text: '',
  accent: '',
  className: '',
};

export default RevealText;
