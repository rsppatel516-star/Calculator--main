import React, { useState, useEffect, useCallback } from 'react';
import { Button } from './Button';
import { History } from './History';
import { History as HistoryIcon, Binary } from 'lucide-react';
import { evaluate } from 'mathjs';

interface HistoryItem {
  equation: string;
  result: string;
  timestamp: number;
}

export const Calculator: React.FC = () => {
  const [equation, setEquation] = useState<string>('');
  const [displayValue, setDisplayValue] = useState<string>('0');
  const [memory, setMemory] = useState<number>(0);
  const [isScientific, setIsScientific] = useState<boolean>(false);
  const [isRad, setIsRad] = useState<boolean>(true);
  const [resetNext, setResetNext] = useState<boolean>(false);
  
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('calc_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('calc_history', JSON.stringify(history));
  }, [history]);

  const handleNumber = useCallback((num: string) => {
    setEquation(prev => {
      if (resetNext) {
        setResetNext(false);
        return num;
      }
      return prev === '0' ? num : prev + num;
    });
    setDisplayValue(prev => {
      if (resetNext || prev === '0') return num;
      return prev.length < 20 ? prev + num : prev;
    });
  }, [resetNext]);

  const handleDecimal = useCallback(() => {
    setEquation(prev => {
      if (resetNext) {
        setResetNext(false);
        return '0.';
      }
      return prev + '.';
    });
    setDisplayValue(prev => resetNext ? '0.' : (prev.includes('.') ? prev : prev + '.'));
    setResetNext(false);
  }, [resetNext]);

  const handleClearAll = useCallback(() => {
    setEquation('');
    setDisplayValue('0');
    setResetNext(false);
  }, []);

  const handleBackspace = useCallback(() => {
    setEquation(prev => prev.length > 0 ? prev.slice(0, -1) : '');
    setDisplayValue(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
  }, []);

  const handleOperation = useCallback((op: string) => {
    setEquation(prev => {
      setResetNext(false);
      const lastChar = prev.trim().slice(-1);
      if (['+', '−', '×', '÷'].includes(lastChar)) {
        return prev.slice(0, -1) + op;
      }
      return prev + ' ' + op + ' ';
    });
  }, []);

  const handleScientific = useCallback((func: string) => {
    setEquation(prev => {
      setResetNext(false);
      if (func === 'π') return prev + 'pi';
      if (func === 'e') return prev + 'e';
      if (func === '^') return prev + '^';
      return prev + func + '(';
    });
  }, []);

  const handleParenthesis = useCallback((p: string) => {
    setEquation(prev => prev + p);
  }, []);

  const handlePercentage = useCallback(() => {
    setEquation(prev => prev + '/100');
  }, []);

  const handleEquals = useCallback(() => {
    if (!equation) return;
    
    try {
      let mathEq = equation
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-');

      const scope = {
        sin: (x: number) => isRad ? Math.sin(x) : Math.sin(x * Math.PI / 180),
        cos: (x: number) => isRad ? Math.cos(x) : Math.cos(x * Math.PI / 180),
        tan: (x: number) => isRad ? Math.tan(x) : Math.tan(x * Math.PI / 180),
        log: (x: number) => Math.log10(x),
        ln: (x: number) => Math.log(x),
        sqrt: (x: number) => Math.sqrt(x),
        pi: Math.PI,
        e: Math.E
      };

      const result = evaluate(mathEq, scope);
      const formattedResult = parseFloat(Number(result).toPrecision(12)).toString();
      
      const newHistoryItem = {
        equation: equation,
        result: formattedResult,
        timestamp: Date.now()
      };
      setHistory(prev => [newHistoryItem, ...prev.slice(0, 49)]);

      setDisplayValue(formattedResult);
      setEquation(formattedResult);
      setResetNext(true);
    } catch (error) {
      setDisplayValue('Error');
      setResetNext(true);
    }
  }, [equation, isRad]);

  const handleMemoryClear = useCallback(() => {
    setMemory(0);
  }, []);

  const handleMemoryRecall = useCallback(() => {
    setEquation(prev => prev + memory.toString());
    setDisplayValue(memory.toString());
  }, [memory]);

  const handleMemoryAdd = useCallback(() => {
    try {
      let mathEq = equation.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      const result = evaluate(mathEq);
      setMemory(prev => prev + Number(result));
      setResetNext(true);
    } catch {
      // Ignore error
    }
  }, [equation]);

  const handleMemorySubtract = useCallback(() => {
    try {
      let mathEq = equation.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      const result = evaluate(mathEq);
      setMemory(prev => prev - Number(result));
      setResetNext(true);
    } catch {
      // Ignore error
    }
  }, [equation]);

  return (
    <div className="w-full bg-light-panel dark:bg-dark-panel p-6 sm:p-8 rounded-[2rem] shadow-2xl relative overflow-hidden mx-auto transition-all duration-500 border border-slate-200/50 dark:border-slate-800/50 backdrop-blur-xl">
      
      <div className="flex justify-between items-center px-2 mb-6">
        <div className="text-slate-700 dark:text-slate-300 font-semibold text-base flex items-center space-x-2">
          <span>{isScientific ? 'Scientific Mode' : 'Standard Mode'}</span>
          {isScientific && (
            <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-md">
              {isRad ? 'Rad' : 'Deg'}
            </span>
          )}
          {memory !== 0 && (
            <span className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded-md">
              M
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setIsScientific(!isScientific)}
            className={`p-2.5 rounded-xl transition-colors ${isScientific ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'}`}
            title="Toggle Scientific Mode"
          >
            <Binary size={16} />
          </button>
          <button 
            onClick={() => setIsHistoryOpen(true)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            title="View History"
          >
            <HistoryIcon size={16} />
          </button>
        </div>
      </div>

      <div className="mb-6 select-none text-right p-4 bg-slate-50/50 dark:bg-dark-display rounded-2xl border border-slate-100 dark:border-slate-800/50 flex flex-col items-end justify-end min-h-[100px] shadow-inner">
        <div className="text-slate-400 dark:text-slate-500 text-xs sm:text-sm min-h-[20px] w-full truncate">
          {equation || ' '}
        </div>
        <div className="text-slate-800 dark:text-slate-100 text-4xl sm:text-5xl font-medium tracking-tight truncate py-1 w-full">
          {displayValue}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-3">
        <Button variant="special" className="h-10 sm:h-10 text-sm" onClick={handleMemoryClear}>MC</Button>
        <Button variant="special" className="h-10 sm:h-10 text-sm" onClick={handleMemoryRecall}>MR</Button>
        <Button variant="special" className="h-10 sm:h-10 text-sm" onClick={handleMemoryAdd}>M+</Button>
        <Button variant="special" className="h-10 sm:h-10 text-sm" onClick={handleMemorySubtract}>M-</Button>
      </div>

      {isScientific && (
        <div className="grid grid-cols-4 gap-3 mb-3 animate-fade-in">
          <Button variant="special" className="text-base" onClick={() => handleScientific('sin')}>sin</Button>
          <Button variant="special" className="text-base" onClick={() => handleScientific('cos')}>cos</Button>
          <Button variant="special" className="text-base" onClick={() => handleScientific('tan')}>tan</Button>
          <Button variant="special" className="text-base" onClick={() => handleScientific('log')}>log</Button>
          
          <Button variant="special" className="text-base" onClick={() => handleScientific('ln')}>ln</Button>
          <Button variant="special" className="text-base" onClick={() => handleScientific('sqrt')}>√</Button>
          <Button variant="special" className="text-base" onClick={() => handleScientific('^')}>xʸ</Button>
          <Button variant="special" className="text-base" onClick={() => handleScientific('π')}>π</Button>
          
          <Button variant="special" className="text-base" onClick={() => handleScientific('e')}>e</Button>
          <Button variant="special" className="text-base" onClick={() => handleParenthesis('(')}>(</Button>
          <Button variant="special" className="text-base" onClick={() => handleParenthesis(')')}>)</Button>
          <Button variant="special" className="text-sm font-bold bg-slate-300 dark:bg-slate-700" onClick={() => setIsRad(!isRad)}>
            {isRad ? 'Rad' : 'Deg'}
          </Button>
        </div>
      )}

      <div className="grid grid-cols-4 gap-3">
        <Button variant="special" onClick={handleClearAll}>AC</Button>
        <Button variant="special" onClick={handleBackspace}>⌫</Button>
        <Button variant="special" onClick={handlePercentage}>%</Button>
        <Button variant="operator" onClick={() => handleOperation('÷')}>÷</Button>
        
        <Button onClick={() => handleNumber('7')}>7</Button>
        <Button onClick={() => handleNumber('8')}>8</Button>
        <Button onClick={() => handleNumber('9')}>9</Button>
        <Button variant="operator" onClick={() => handleOperation('×')}>×</Button>
        
        <Button onClick={() => handleNumber('4')}>4</Button>
        <Button onClick={() => handleNumber('5')}>5</Button>
        <Button onClick={() => handleNumber('6')}>6</Button>
        <Button variant="operator" onClick={() => handleOperation('−')}>−</Button>
        
        <Button onClick={() => handleNumber('1')}>1</Button>
        <Button onClick={() => handleNumber('2')}>2</Button>
        <Button onClick={() => handleNumber('3')}>3</Button>
        <Button variant="operator" onClick={() => handleOperation('+')}>+</Button>
        
        <Button onClick={() => handleNumber('0')} gridSpan={2}>0</Button>
        <Button onClick={handleDecimal}>.</Button>
        <Button variant="equals" onClick={handleEquals}>=</Button>
      </div>

      <History 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        history={history} 
        onClear={() => setHistory([])} 
        onSelectEquation={(val) => {
          setEquation(val);
          setDisplayValue(val);
          setResetNext(false);
          setIsHistoryOpen(false);
        }} 
      />
    </div>
  );
};
