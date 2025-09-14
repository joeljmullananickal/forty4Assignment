import React from 'react';
import LoadingSpinner from './LoadingSpinner';

const LoadingOverlay = ({ 
  isVisible, 
  message = 'Processing...', 
  className = '' 
}) => {
  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 bg-black bg-opacity-25 loading-overlay flex items-center justify-center z-50 ${className}`}
      style={{
        animation: 'fadeIn 0.2s ease-in-out'
      }}
    >
      <div 
        className="bg-white p-6 rounded-lg shadow-lg transform transition-all duration-200 ease-in-out"
        style={{
          animation: 'slideIn 0.2s ease-out'
        }}
      >
        <LoadingSpinner size="large" />
        <p className="mt-4 text-center text-gray-600">{message}</p>
      </div>
    </div>
  );
};

export default LoadingOverlay;
