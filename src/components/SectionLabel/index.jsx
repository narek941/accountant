import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import styles from './SectionLabel.scss';

// Small pill with a dot that sits above every section heading.
const SectionLabel = ({ children, dark, className }) => (
  <span
    className={classNames(styles.label, className, {
      [styles.label_dark]: dark,
    })}
  >
    <i className={styles.label__dot} />
    {children}
  </span>
);

SectionLabel.propTypes = {
  children: PropTypes.node.isRequired,
  dark: PropTypes.bool,
  className: PropTypes.string,
};

SectionLabel.defaultProps = {
  dark: false,
  className: '',
};

export default SectionLabel;
