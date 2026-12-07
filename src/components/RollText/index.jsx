import React from 'react';
import PropTypes from 'prop-types';

// Button label that rolls up to a duplicate of itself on hover.
const RollText = ({ children }) => (
  <span className="roll">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);

RollText.propTypes = {
  children: PropTypes.node.isRequired,
};

export default RollText;
