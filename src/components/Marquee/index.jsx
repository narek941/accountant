import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import styles from './Marquee.scss';

// Endless horizontal ticker. Children are rendered twice so the loop is
// seamless; the second copy is hidden from assistive tech.
const Marquee = ({ children, reverse, speed, className }) => (
  <div className={classNames(styles.marquee, className)}>
    <div
      className={classNames(styles.marquee__track, {
        [styles.marquee__track_reverse]: reverse,
      })}
      style={{ animationDuration: `${speed}s` }}
    >
      <div className={styles.marquee__group}>{children}</div>
      <div className={styles.marquee__group} aria-hidden="true">
        {children}
      </div>
    </div>
  </div>
);

Marquee.propTypes = {
  children: PropTypes.node.isRequired,
  reverse: PropTypes.bool,
  speed: PropTypes.number,
  className: PropTypes.string,
};

Marquee.defaultProps = {
  reverse: false,
  speed: 40,
  className: '',
};

export default Marquee;
