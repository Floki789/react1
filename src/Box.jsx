import React from 'react';
import './Box.css';
import classNames from 'classnames';

const Box = ({ children, style, className }) => {
  return (
    <div className={classNames('box', className)} style={style}>
      {children}
    </div>
  );
};

export default Box;