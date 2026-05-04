import { Calculator } from './components/Calculator';

function App() {


  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden transition-colors duration-500">
      


      <div className="relative z-10 text-center mb-6 sm:mb-8 w-full max-w-md animate-fade-in">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-2 transition-all duration-300">
          <span className="text-gradient">Advanced Calculator</span>
        </h1>
        <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 tracking-wide">
          
        </p>
      </div>

      <div className="relative z-10 w-full max-w-[400px]">
        <Calculator />
      </div>

      {/* GitHub & Vercel Badges */}
      <div className="relative z-10 mt-8 flex items-center space-x-4">
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium transition-all duration-200 hover:scale-105 shadow-sm"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          <span>GitHub</span>
        </a>
      </div>
    </div>
  );
}

export default App;
