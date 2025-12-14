import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = Math.min(100, Math.max(0, ((current + 1) / total) * 100));

  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      <div className="flex justify-between text-xs text-slate-400 mb-2 font-medium tracking-wide">
        <span>INÍCIO</span>
        <span>{Math.round(percentage)}%</span>
        <span>FINAL</span>
      </div>
      <div className="h-2 w-full bg-petrol-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-600 to-accent-400 transition-all duration-500 ease-out rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;