import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import GameCard from './GameCard';
import { Game } from '../types';

interface GamesSectionProps {
    gamesData: Game[];
    labels: {
        platforms: string;
    };
    title: string;
    language?: 'en' | 'fa';
}

const WindowsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
    <path d="M4 6.5L14 5.1v10.15H4V6.5zM4 16.75h10V26.9L4 25.5v-8.75zM15.5 4.9L28 3.1v12.15H15.5V4.9zM15.5 16.75H28v12.15l-12.5-1.75V16.75z" />
  </svg>
);

const AndroidIcon: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      {/* Head */}
      <path d="M16,10 C12.6862915,10 10,12.6862915 10,16 L22,16 C22,12.6862915 19.3137085,10 16,10 Z" />
      {/* Antennae */}
      <path d="M12.5,9.5 C12.5,9.5 10,6.5 10,6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M19.5,9.5 C19.5,9.5 22,6.5 22,6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Eyes */}
      <circle cx="13.5" cy="13.5" r="1" fill="white" />
      <circle cx="18.5" cy="13.5" r="1" fill="white" />
      {/* Body with slightly rounded corners */}
      <path d="M10,17 L22,17 A1.5,1.5 0 0,1 23.5,18.5 L23.5,23 A1.5,1.5 0 0,1 22,24.5 L10,24.5 A1.5,1.5 0 0,1 8.5,23 L8.5,18.5 A1.5,1.5 0 0,1 10,17 Z" />
      {/* Arms */}
      <rect x="5.5" y="17.5" width="2" height="5" rx="1" />
      <rect x="24.5" y="17.5" width="2" height="5" rx="1" />
      {/* Legs */}
      <rect x="12.5" y="25" width="2" height="3" rx="1" />
      <rect x="17.5" y="25" width="2" height="3" rx="1" />
    </svg>
  );
};

const GamesSection: React.FC<GamesSectionProps> = ({ gamesData, labels, title, language = 'en' }) => {
  const [activePlatform, setActivePlatform] = useState<'windows' | 'android'>('windows');

  const filteredGames = gamesData.filter((game) => game.category === activePlatform);

  const isRtl = language === 'fa';

  const navContainerRef = React.useRef<HTMLDivElement>(null);
  const windowsBtnRef = React.useRef<HTMLButtonElement>(null);
  const androidBtnRef = React.useRef<HTMLButtonElement>(null);
  const [highlightStyle, setHighlightStyle] = useState<React.CSSProperties>({
    top: '0px',
    height: '0px',
    left: '0px',
    width: '0px',
    opacity: 0
  });
  const [highlightTransitionClass, setHighlightTransitionClass] = useState('duration-0');
  const prevHighlightStyle = React.useRef(highlightStyle);
  const isInitialPlatformLoad = React.useRef(true);
  const lastActivePlatform = React.useRef(activePlatform);

  React.useEffect(() => {
    prevHighlightStyle.current = highlightStyle;
  }, [highlightStyle]);

  const updatePosition = React.useCallback((elastic = false) => {
    let targetRef: React.RefObject<HTMLButtonElement> | null = null;
    switch(activePlatform) {
        case 'windows': targetRef = windowsBtnRef; break;
        case 'android': targetRef = androidBtnRef; break;
    }

    if (targetRef?.current && navContainerRef?.current) {
        const navRect = navContainerRef.current.getBoundingClientRect();
        const targetRect = targetRef.current.getBoundingClientRect();
        const navContainerWidth = navContainerRef.current.offsetWidth;
        
        // Return early if elements do not have any rendered dimensions yet (e.g. before pages transition in)
        if (targetRect.width === 0 || targetRect.height === 0 || navRect.width === 0 || navContainerWidth === 0) {
            return;
        }

        const finalHighlightWidth = targetRect.width;
        const finalHighlightHeight = targetRect.height;
        const finalHighlightLeft = (navContainerWidth - finalHighlightWidth) / 2;
        const finalHighlightTop = targetRect.top - navRect.top;

        const targetStyle: React.CSSProperties = {
            top: `${finalHighlightTop}px`,
            height: `${finalHighlightHeight}px`,
            width: `${finalHighlightWidth}px`,
            left: `${finalHighlightLeft}px`,
            opacity: 1
        };

        if (isInitialPlatformLoad.current) {
            setHighlightTransitionClass('duration-0');
            setHighlightStyle(targetStyle);
            isInitialPlatformLoad.current = false;
            
            requestAnimationFrame(() => {
                setHighlightTransitionClass('duration-300 ease-cubic-out');
            });
            return;
        }

        // Move directly to prevent elastic artifacts if the update is triggered by resizes or loading stabilizers
        if (!elastic) {
            setHighlightTransitionClass('duration-300 ease-cubic-out');
            setHighlightStyle(targetStyle);
            return;
        }

        const currentStyle = prevHighlightStyle.current;
        const currentTop = parseFloat(currentStyle.top as string) || 0;
        const currentHeight = parseFloat(currentStyle.height as string) || targetRect.height;
        const targetTop = parseFloat(targetStyle.top as string);

        if (Math.abs(currentTop - targetTop) < 1) return;

        // Vertical stretch along Y action
        const stretchTop = Math.min(currentTop, targetTop);
        const stretchHeight = Math.max(currentTop + currentHeight, targetTop + targetRect.height) - stretchTop;

        // Squash the width on horizontal plane during active shift
        const stretchedWidth = finalHighlightWidth * 0.45;
        const stretchedLeft = (navContainerWidth - stretchedWidth) / 2;
        
        const stretchStyle: React.CSSProperties = {
            ...currentStyle,
            top: `${stretchTop}px`,
            height: `${stretchHeight}px`,
            width: `${stretchedWidth}px`,
            left: `${stretchedLeft}px`,
            opacity: 1,
        };

        // Phase 1: Stretch and squash (duration-300 matches the bottom nav bar rhythm exactly)
        setHighlightTransitionClass('duration-300 ease-in-out');
        setHighlightStyle(stretchStyle);

        // Phase 2: Snap shape and restore proportions
        const timer = setTimeout(() => {
            setHighlightTransitionClass('duration-300 ease-cubic-out');
            setHighlightStyle(targetStyle);
        }, 300);
        return () => clearTimeout(timer);
    }
  }, [activePlatform]);

  React.useLayoutEffect(() => {
    const isPlatformChanged = lastActivePlatform.current !== activePlatform;
    lastActivePlatform.current = activePlatform;

    const cleanup = updatePosition(isPlatformChanged);

    // Watch for sizes shifting
    const handleResize = () => updatePosition(false);
    window.addEventListener('resize', handleResize);

    // Stabilize measurement over early timeline timeouts
    const t1 = setTimeout(() => updatePosition(false), 50);
    const t2 = setTimeout(() => updatePosition(false), 150);
    const t3 = setTimeout(() => updatePosition(false), 300);
    const t4 = setTimeout(() => updatePosition(false), 600);
    const t5 = setTimeout(() => updatePosition(false), 1200);
    const t6 = setTimeout(() => updatePosition(false), 2400);

    return () => {
      if (cleanup) cleanup();
      window.removeEventListener('resize', handleResize);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [activePlatform, updatePosition]);

  const menuItems = [
    {
      id: 'windows' as const,
      label: isRtl ? 'ویندوز / PC' : 'Windows / PC',
      icon: WindowsIcon,
    },
    {
      id: 'android' as const,
      label: isRtl ? 'اندروید / Mobile' : 'Android / Mobile',
      icon: AndroidIcon,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 pl-16 pr-4 md:p-8 md:pl-28 lg:pl-32 lg:pr-8 relative">
      {/* Title */}
      <h2 className="text-5xl font-black text-center text-gray-800 dark:text-gray-100 mb-12 tracking-tight">
        {title}
      </h2>

      {/* Floating Left Side Sidebar (Docks beautifully on the left side of screen) */}
      <div 
        className="fixed left-3 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center"
      >
        <div 
          ref={navContainerRef}
          className="relative flex flex-col gap-3 p-2 bg-white/80 dark:bg-gray-900/85 border border-slate-200/60 dark:border-gray-700/60 rounded-full shadow-2xl backdrop-blur-md"
        >
          {/* Elastic sliding background indicator (hidden until size measurements are successful) */}
          <div
              className={`absolute bg-blue-600 rounded-full shadow-lg transition-all ${highlightTransitionClass}`}
              style={{
                ...highlightStyle,
                display: highlightStyle.opacity === 0 ? 'none' : 'block'
              }}
          />

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePlatform === item.id;
            const btnRef = item.id === 'windows' ? windowsBtnRef : androidBtnRef;
            return (
              <button
                ref={btnRef}
                key={item.id}
                onClick={() => setActivePlatform(item.id)}
                className={`relative z-10 flex items-center justify-center w-11 h-11 md:w-13 md:h-13 rounded-full font-bold transition-all duration-300 group select-none ${
                  isActive && highlightStyle.opacity === 1
                    ? 'text-white scale-110'
                    : isActive
                      ? 'text-blue-600 dark:text-blue-400 scale-110'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-slate-200/50 dark:hover:bg-gray-800/60'
                }`}
                aria-label={`Show ${item.label} games`}
              >
                <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                
                {/* Tooltip on right/left of the button based on text direction */}
                <span 
                  className={`absolute ${isRtl ? 'right-full mr-3' : 'left-full ml-3'} top-1/2 -translate-y-1/2 scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs font-bold rounded-lg py-1.5 px-3 pointer-events-none whitespace-nowrap z-50 shadow-md`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* GAMES GRID CONTAINER */}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePlatform}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
          >
            {filteredGames.length > 0 ? (
              filteredGames.map((game) => (
                <GameCard key={game.id} game={game} labels={labels} language={language} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500 dark:text-gray-400">
                {isRtl ? 'هیچ بازی در این پلتفرم یافت نشد.' : 'No games found for this platform.'}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GamesSection;
