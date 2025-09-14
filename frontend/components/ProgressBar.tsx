
import React from 'react';

interface ProgressBarProps {
  value: number; // 0 to 100
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, className }) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={`w-full bg-gray-200 rounded-full h-2.5 ${className}`}>
      <div
        className="bg-brand-green-light h-2.5 rounded-full transition-all duration-500"
        style={{ width: `${clampedValue}%` }}
      ></div>
    </div>
  );
};
