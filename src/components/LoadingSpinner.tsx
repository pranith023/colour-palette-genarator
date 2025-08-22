import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'white' | 'gradient';
}

export default function LoadingSpinner({ size = 'md', variant = 'primary' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const variantClasses = {
    primary: 'border-indigo-600 border-t-transparent',
    white: 'border-white border-t-transparent',
    gradient: 'border-transparent'
  };

  if (variant === 'gradient') {
    return (
      <div className={`${sizeClasses[size]} relative`}>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-spin"></div>
        <div className="absolute inset-1 rounded-full bg-white"></div>
      </div>
    );
  }

  return (
    <div className={`${sizeClasses[size]} border-2 ${variantClasses[variant]} rounded-full animate-spin`}></div>
  );
}