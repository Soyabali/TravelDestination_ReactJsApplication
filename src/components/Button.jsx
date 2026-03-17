import React from 'react';
import '../styles/button.css';

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  className = ''
}) {
  const buttonClass = `btn btn-${variant} btn-${size} ${className}`;
  
  return (
    <button className={buttonClass} onClick={onClick}>
      {children}
    </button>
  );
}
