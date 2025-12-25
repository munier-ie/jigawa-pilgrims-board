import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  light?: boolean;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className = '', light = false }) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-[3px]',
    lg: 'w-8 h-8 border-[3px]'
  };

  const colorClasses = light 
    ? 'border-white border-t-transparent' 
    : 'border-primary border-t-transparent dark:border-white dark:border-t-transparent';

  return (
    <div 
      className={`${sizeClasses[size]} rounded-full animate-spin ${colorClasses} ${className}`}
      role="status"
      aria-label="loading"
    />
  );
};

export default Spinner;
