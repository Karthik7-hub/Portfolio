import React from 'react';

export const HairlineRule = ({ className = '', ...props }) => {
  return <hr className={`hairline-rule ${className}`} {...props} />;
};
