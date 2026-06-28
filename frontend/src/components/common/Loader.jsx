import React from 'react';

/**
 * Centered state suspension indicator providing visual pipeline status
 */
export const Loader = ({ size = 'medium', className = '' }) => {
  const dimensionStyles = {
    small: 'w-6 h-6 border-2',
    medium: 'w-10 h-10 border-3',
    large: 'w-16 h-16 border-4'
  };

  return (
    <div className={`flex items-center justify-center p-8 w-full ${className}`}>
      <div className={`spinner-ring ${dimensionStyles[size]}`}></div>
    </div>
  );
};