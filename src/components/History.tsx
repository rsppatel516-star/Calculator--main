import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, X } from 'lucide-react';

interface HistoryItem {
  equation: string;
  result: string;
  timestamp: number;
}

interface HistoryProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onClear: () => void;
  onSelectEquation: (value: string) => void;
}

export const History: React.FC<HistoryProps> = ({
  isOpen,
  onClose,
  history,
  onClear,
  onSelectEquation
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-[#1c1c1e] text-white z-50 p-6 shadow-xl flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">History</h3>
              <div className="flex items-center space-x-2">
                {history.length > 0 && (
                  <button 
                    onClick={onClear}
                    className="p-2 rounded-full hover:bg-white/10 text-red-500 transition-colors"
                    title="Clear History"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
                <button 
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/10 text-slate-400 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {history.length === 0 ? (
                <div className="text-slate-500 text-center mt-10 text-sm">
                  No recent calculations
                </div>
              ) : (
                history.map((item) => (
                  <div 
                    key={item.timestamp}
                    onClick={() => onSelectEquation(item.result)}
                    className="p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors text-right border border-white/5"
                  >
                    <div className="text-slate-400 text-sm truncate mb-1">
                      {item.equation}
                    </div>
                    <div className="text-xl font-medium truncate">
                      {item.result}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
