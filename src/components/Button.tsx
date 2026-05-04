import React from 'react';
import { motion } from 'framer-motion';

type ButtonVariant = 'number' | 'operator' | 'special' | 'equals';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  gridSpan?: number;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick,
  variant = 'number', 
  gridSpan = 1,
  className = '',
}) => {
  const baseStyles = "relative flex items-center justify-center font-medium transition-all duration-200 select-none focus:outline-none text-xl sm:text-2xl rounded-2xl shadow-sm w-full";
  
  const variants = {
    number: "bg-light-button dark:bg-dark-button text-slate-800 dark:text-slate-200 hover:bg-light-button-hover dark:hover:bg-dark-button-hover active:scale-95",
    operator: "bg-accent-blue text-white hover:bg-accent-blue-hover active:scale-95",
    special: "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95",
    equals: "bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 shadow-blue-500/30 active:scale-95"
  };

  const spanClasses = gridSpan === 2 ? "col-span-2" : "";
  const aspectClasses = "h-14 sm:h-16";

  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${spanClasses} ${aspectClasses} ${className}`}
    >
      {children}
    </motion.button>
  );
};
