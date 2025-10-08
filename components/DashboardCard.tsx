
import React from 'react';

interface DashboardCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, change, changeType, icon }) => {
  const isIncrease = changeType === 'increase';
  const changeColor = isIncrease ? 'text-green-400' : 'text-red-400';

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg flex items-start justify-between">
      <div>
        <p className="text-sm text-slate-400 font-medium">{title}</p>
        <p className="text-3xl font-bold text-white mt-1">{value}</p>
        <div className="flex items-center mt-2">
          <span className={`flex items-center text-sm font-semibold ${changeColor}`}>
            {isIncrease ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
            {change}
          </span>
          <span className="text-xs text-slate-500 ml-2">vs last month</span>
        </div>
      </div>
      <div className="bg-slate-900 text-cyan-400 p-3 rounded-lg">
        {React.cloneElement(icon, { className: "h-6 w-6" })}
      </div>
    </div>
  );
};
