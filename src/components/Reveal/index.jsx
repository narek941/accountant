import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import useInView from '../../hooks/useInView';

// Fades and lifts its children into place when scrolled into view.
const Reveal = ({ as: Tag, delay, className, children, ...rest }) => {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <Tag
      ref={ref}
      className={classNames('reveal', className, { 'is-visible': inView })}
      style={delay ? { '--reveal-delay': `${delay}s` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
};

Reveal.propTypes = {
  as: PropTypes.elementType,
  delay: PropTypes.number,
  className: PropTypes.string,
  children: PropTypes.node,
};

Reveal.defaultProps = {
  as: 'div',
  delay: 0,
  className: '',
  children: null,
};

export default Reveal;
