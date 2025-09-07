import React from 'react';
import { Brain } from 'lucide-react';

const LoadingSpinner = ({ size = 'large', message = 'Načítání...' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
    large: 'w-8 h-8'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4 animate-pulse">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <div className="flex items-center justify-center mb-4">
          <div className={`animate-spin rounded-full border-b-2 border-primary-600 ${sizeClasses[size]}`}></div>
        </div>
        <p className="text-secondary-600 font-medium">{message}</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
