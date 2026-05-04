import React from 'react';

interface DisplayProps {
  value: string;
  previousValue: string | null;
  operation: string | null;
}

export const Display: React.FC<DisplayProps> = ({ value, previousValue, operation }) => {
  // Format long numbers to prevent overflow
  const formatValue = (val: string) => {
    if (val.length > 12) {
      const num = parseFloat(val);
      if (!isNaN(num)) {
        return num.toExponential(6);
      }
    }
    return val;
  };

  return (
    <div className="w-full mb-4 flex flex-col items-end justify-end p-5 h-28 rounded-xl bg-light-display dark:bg-dark-display transition-colors duration-300">
      <div className="text-slate-500 dark:text-slate-400 text-sm h-6 font-medium flex items-center justify-end w-full truncate mb-1">
        {previousValue} {operation && <span className="text-accent-blue ml-2">{operation}</span>}
      </div>
      <div className="text-4xl font-normal text-slate-800 dark:text-slate-100 truncate w-full text-right tracking-tight">
        {formatValue(value)}
      </div>
    </div>
  );
};
