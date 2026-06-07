import React, { useState, useEffect, useMemo, useRef, useLayoutEffect, forwardRef } from 'react';
import type { Section, Language, Theme } from './types';
import { InfoIcon, MailIcon, GamesIcon, LanguageIcon, SunIcon, MoonIcon, translations, LOGO_URL, LOGO_URL_DARK, INTRO_LOGO_URL, INTRO_LOGO_URL_DARK } from './constants';
import { Users } from 'lucide-react';
import GamesSection from './components/GamesSection';
import AboutSection from './components/AboutSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// A more beautiful, animated theme toggle
const ThemeToggle: React.FC<{ theme: Theme; onClick: () => void; }> = ({ theme, onClick }) => (
  <button
    onClick={onClick}
    aria-label="Toggle theme"
    className="relative w-14 h-8 rounded-full flex items-center bg-gray-700 dark:bg-gray-200 transition-colors duration-300"
  >
    <div className="absolute inset-0 flex items-center justify-between px-2">
      <SunIcon className="w-5 h-5 text-yellow-400 opacity-0 dark:opacity-100 transition-opacity duration-300 relative -translate-x-0.5"/>
      <MoonIcon className="w-5 h-5 text-blue-300 opacity-100 dark:opacity-0 transition-opacity duration-300 relative translate-x-0.5"/>
    </div>
    <div
      className={`absolute w-6 h-6 bg-white dark:bg-gray-800 rounded-full shadow-md transform transition-transform duration-300 ease-in-out
        ${theme === 'light' ? 'translate-x-1' : 'translate-x-7'}`
      }
    />
  </button>
);

const NavButton = forwardRef<HTMLButtonElement, {
    onClick: () => void;
    label: string;
    isActive?: boolean;
    children: React.ReactNode;
}>(({ onClick, label, children, isActive }, ref) => (
    <button
        ref={ref}
        onClick={onClick}
        aria-label={label}
        className={`relative z-10 p-3 rounded-full transition-colors duration-300 group ${
            isActive
                ? 'text-white'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
        }`}
    >
        {children}
        <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {label}
        </span>
    </button>
));
NavButton.displayName = 'NavButton';


const App: React.FC = () => {
  const [animationStep, setAnimationStep] = useState(0); // 0: start, 1: fade-in logo, 2: move logo, 3: show content, 4: finished
  const [activeSection, setActiveSection] = useState<Section>('games');
  const [targetSection, setTargetSection] = useState<Section>('games');
  const [isChangingSection, setIsChangingSection] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [isChangingLanguage, setIsChangingLanguage] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');

  const navContainerRef = useRef<HTMLDivElement>(null);
  const gamesBtnRef = useRef<HTMLButtonElement>(null);
  const aboutBtnRef = useRef<HTMLButtonElement>(null);
  const teamBtnRef = useRef<HTMLButtonElement>(null);
  const contactBtnRef = useRef<HTMLButtonElement>(null);
  const [highlightStyle, setHighlightStyle] = useState<React.CSSProperties>({ left: '0px', width: '0px', height: '48px', top: '8px', opacity: 0 });
  const [highlightTransitionClass, setHighlightTransitionClass] = useState('duration-0');
  
  const prevHighlightStyle = useRef(highlightStyle);
  const isInitialPageLoad = useRef(true);

  const t = translations[language];

  // SEO: Update document title and meta description based on section and language
  useEffect(() => {
    let title: string;
    let description: string;

    const baseTitle = language === 'en' ? 'OddBits Games | Indie Game Studio' : 'آدبیتس گیمز | استودیو بازی سازی مستقل';
    
    switch (activeSection) {
      case 'games':
        title = `${t.gamesSection.title} | ${baseTitle}`;
        description = language === 'en' 
            ? `Explore innovative games from OddBits Games like '${t.games[0].title}'. Discover unique stories, engaging gameplay, and our passion for creating memorable experiences.`
            : `بازی‌های نوآورانه آدبیتس گیمز مانند «${t.games[0].title}» را کشف کنید. با داستان‌های منحصر به فرد، گیم‌پلی جذاب و اشتیاق ما برای ساخت تجربیات به یاد ماندنی آشنا شوید.`;
        break;
      case 'about':
        title = `${t.about.title} | ${baseTitle}`;
        description = t.about.text.split('. ')[0] + '.';
        break;
      case 'team':
        title = `${t.team.title} | ${baseTitle}`;
        description = t.team.subtitle;
        break;
      case 'contact':
        title = `${t.contact.title} | ${baseTitle}`;
        description = language === 'en' 
            ? (t.contact.description.split('? ')[0] + '?')
            : (t.contact.description.split('؟ ')[0] + '؟');
        break;
      default:
        title = baseTitle;
        description = t.about.text.split('. ')[0] + '.';
    }
    
    document.title = title;

    const updateMetaTag = (selector: string, content: string) => {
      const element = document.querySelector(selector) as HTMLMetaElement | null;
      if (element) {
        element.setAttribute('content', content);
      }
    };
    
    updateMetaTag('#meta-description', description);
    updateMetaTag('meta[property="og:title"]', title);
    updateMetaTag('meta[property="og:description"]', description);
    updateMetaTag('meta[name="twitter:title"]', title);
    updateMetaTag('meta[name="twitter:description"]', description);

  }, [activeSection, t, language]);

  useEffect(() => {
    prevHighlightStyle.current = highlightStyle;
  }, [highlightStyle]);

  useEffect(() => {
    const sequence = [
      () => setAnimationStep(1), // 100ms
      () => setAnimationStep(2), // 1500ms
      () => setAnimationStep(3), // 1000ms
      () => setAnimationStep(4), // 500ms
    ];
    const delays = [100, 1500, 1000, 500];

    if (animationStep < sequence.length) {
      const timer = setTimeout(sequence[animationStep], delays[animationStep]);
      return () => clearTimeout(timer);
    }
  }, [animationStep]);
  
  useLayoutEffect(() => {
    if (animationStep < 4) return;

    let targetRef: React.RefObject<HTMLButtonElement> | null = null;
    switch(targetSection) {
        case 'games': targetRef = gamesBtnRef; break;
        case 'about': targetRef = aboutBtnRef; break;
        case 'team': targetRef = teamBtnRef; break;
        case 'contact': targetRef = contactBtnRef; break;
    }

    if (targetRef?.current && navContainerRef?.current) {
        const navRect = navContainerRef.current.getBoundingClientRect();
        const targetRect = targetRef.current.getBoundingClientRect();
        const navContainerHeight = navContainerRef.current.offsetHeight;
        
        const finalHighlightHeight = targetRect.height;
        const finalHighlightTop = (navContainerHeight - finalHighlightHeight) / 2;

        const targetStyle: React.CSSProperties = {
            left: `${targetRect.left - navRect.left}px`,
            width: `${targetRect.width}px`,
            height: `${finalHighlightHeight}px`,
            top: `${finalHighlightTop}px`,
            opacity: 1
        };

        if (isInitialPageLoad.current || isChangingLanguage) {
            setHighlightTransitionClass('duration-0');
            setHighlightStyle(targetStyle);
            isInitialPageLoad.current = false;
            
            requestAnimationFrame(() => {
                setHighlightTransitionClass('duration-300 ease-cubic-out');
            });
            return;
        }

        const currentStyle = prevHighlightStyle.current;
        const currentLeft = parseFloat(currentStyle.left as string);
        const currentWidth = parseFloat(currentStyle.width as string);
        const targetLeft = parseFloat(targetStyle.left as string);

        if (Math.abs(currentLeft - targetLeft) < 1) return;

        const stretchLeft = Math.min(currentLeft, targetLeft);
        const stretchWidth = Math.max(currentLeft + currentWidth, targetLeft + targetRect.width) - stretchLeft;

        // Make it thinner during stretch
        const stretchedHeight = finalHighlightHeight * 0.5;
        const stretchedTop = (navContainerHeight - stretchedHeight) / 2;
        
        const stretchStyle: React.CSSProperties = {
            ...currentStyle,
            left: `${stretchLeft}px`,
            width: `${stretchWidth}px`,
            height: `${stretchedHeight}px`,
            top: `${stretchedTop}px`,
            opacity: 1,
        };

        // Phase 1: Stretch and squash
        setHighlightTransitionClass('duration-300 ease-in-out');
        setHighlightStyle(stretchStyle);

        // Phase 2: Return to normal size at target
        setTimeout(() => {
            setHighlightTransitionClass('duration-300 ease-cubic-out');
            setHighlightStyle(targetStyle);
        }, 300);
    }
  }, [targetSection, language, animationStep, isChangingLanguage]);


  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleNavClick = (section: Section) => {
    if (section !== activeSection) {
      setIsChangingSection(true);
      setTargetSection(section);
      setTimeout(() => {
        setActiveSection(section);
        // Scroll to top of the content area
        const mainEl = document.querySelector('main');
        if (mainEl) mainEl.scrollTo(0, 0);
        setIsChangingSection(false);
      }, 300);
    }
  };

  const handleLanguageSwitch = () => {
    setIsChangingLanguage(true);
    setTimeout(() => {
      setLanguage(prev => (prev === 'en' ? 'fa' : 'en'));
      setIsChangingLanguage(false);
    }, 300);
  };
  const handleThemeSwitch = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const headerHeight = 'h-20';
  const mainPaddingTop = 'pt-20';
  const navHeight = 'h-24';
  const mainPaddingBottom = 'pb-24';
  
  const initialLogoWidth = 336;
  const initialLogoHeight = 124; 
  const finalLogoHeight = 42.3;
  const scaleFactor = finalLogoHeight / initialLogoHeight;

  const initialTranslateY = 'calc(50vh - 50%)';
  const finalTranslateY = 'calc(40px - 53.1%)';
  
  const logoTransform = animationStep >= 2 
    ? `translate(-50%, ${finalTranslateY}) scale(${scaleFactor})`
    : `translate(-50%, ${initialTranslateY}) scale(1)`;

  const memoizedContent = useMemo(() => {
    switch (activeSection) {
      case 'games':
        return <GamesSection title={t.gamesSection.title} gamesData={t.games} labels={t.gameCard} language={language} />;
      case 'about':
        return <AboutSection content={t.about} logoUrl={LOGO_URL} logoUrlDark={LOGO_URL_DARK} />;
      case 'team':
        return <TeamSection content={t.team} />;
      case 'contact':
        return <ContactSection content={t.contact} />;
      default:
        return null;
    }
  }, [activeSection, t, LOGO_URL, LOGO_URL_DARK, language]);

  return (
    <div className={`animated-bg min-h-screen w-full antialiased flex flex-col font-sans text-gray-800 dark:text-gray-200`}>
      {animationStep < 4 && (
        <>
          <div className={`fixed inset-0 bg-white dark:bg-black z-50 transition-opacity duration-1000 ${animationStep >= 2 ? 'opacity-0' : 'opacity-100'}`}/>
          <img
            src={INTRO_LOGO_URL}
            alt={t.studioName}
            className="fixed left-1/2 top-0 z-[60] select-none transition-all duration-1000 ease-in-out"
            style={{
              opacity: animationStep === 1 ? 1 : 0,
              width: `${initialLogoWidth}px`,
              height: `${initialLogoHeight}px`,
              transform: logoTransform,
              transformOrigin: 'center center',
            }}
          />
        </>
      )}

      <header 
        className={`fixed top-0 left-0 right-0 ${headerHeight} z-30 transition-opacity duration-500 flex items-center justify-center
        ${animationStep >= 3 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-slate-100/80 dark:bg-gray-900/80 backdrop-blur-sm transition-colors duration-300 ease-in-out" />
        {animationStep >= 3 && (
            <div className="relative h-12 w-auto animate-fade-in">
                <img
                    src={INTRO_LOGO_URL}
                    alt={t.studioName}
                    className={`h-12 w-auto transition-opacity duration-300 ease-in-out ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`}
                />
                <img
                    src={INTRO_LOGO_URL_DARK}
                    alt={t.studioName}
                    className={`absolute inset-0 h-12 w-auto transition-opacity duration-300 ease-in-out ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`}
                />
            </div>
        )}
      </header>

      <main className={`w-full flex-grow ${mainPaddingTop} ${mainPaddingBottom} transition-opacity duration-500 overflow-y-auto ${animationStep >= 3 ? 'opacity-100' : 'opacity-0'}`}>
        <div className={`transition-opacity duration-300 ease-in-out animate-slide-in-up ${isChangingSection || isChangingLanguage ? 'opacity-0' : 'opacity-100'}`}>
          {memoizedContent}
        </div>
      </main>

      <div className={`fixed bottom-0 left-0 right-0 z-40 transition-opacity duration-500 ${animationStep >= 3 ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex justify-center">
            <Footer />
        </div>
        <nav className={`w-full ${navHeight} flex justify-center items-center gap-4 bg-slate-100/80 dark:bg-gray-900/80 backdrop-blur-sm`}>
            <div ref={navContainerRef} className="relative p-2 flex items-center gap-4 bg-white/70 dark:bg-gray-800/70 rounded-full shadow-lg [direction:ltr]">
                <div
                    className={`absolute bg-blue-600 rounded-full shadow-lg transition-all ${highlightTransitionClass}`}
                    style={highlightStyle}
                />

                <NavButton ref={gamesBtnRef} onClick={() => handleNavClick('games')} label={t.nav.games} isActive={activeSection === 'games' || (isChangingSection && targetSection === 'games')}>
                    <GamesIcon className="w-6 h-6" />
                </NavButton>
                <NavButton ref={aboutBtnRef} onClick={() => handleNavClick('about')} label={t.nav.about} isActive={activeSection === 'about' || (isChangingSection && targetSection === 'about')}>
                    <InfoIcon className="w-6 h-6" />
                </NavButton>
                <NavButton ref={teamBtnRef} onClick={() => handleNavClick('team')} label={t.nav.team} isActive={activeSection === 'team' || (isChangingSection && targetSection === 'team')}>
                    <Users className="w-6 h-6" />
                </NavButton>
                 <NavButton ref={contactBtnRef} onClick={() => handleNavClick('contact')} label={t.nav.contact} isActive={activeSection === 'contact' || (isChangingSection && targetSection === 'contact')}>
                    <MailIcon className="w-6 h-6" />
                </NavButton>
                <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 relative z-10" />
                <NavButton onClick={handleLanguageSwitch} label={t.nav.language}>
                    <LanguageIcon className="w-6 h-6" />
                </NavButton>
                <ThemeToggle theme={theme} onClick={handleThemeSwitch} />
            </div>
        </nav>
      </div>
    </div>
  );
};

export default App;