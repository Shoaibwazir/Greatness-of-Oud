import React from 'react';

const Button = ({ children, variant = 'primary', onClick, disabled = false, type = 'button' }) => {
  const className = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  
  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;