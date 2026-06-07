import React from 'react';
import voidEchoesImg from '/src/assets/images/void_echoes_cover_1780851679685.png';
import glyphwoodImg from '/src/assets/images/glyphwood_cover_1780851695267.png';
import cyberPulseImg from '/src/assets/images/cyber_pulse_cover_1780851713620.png';
import hexPuzzleImg from '/src/assets/images/hex_puzzle_cover_1780851728381.png';
import shadowRunImg from '/src/assets/images/shadow_run_cover_1780851747840.png';

export const translations = {
  en: {
    studioName: 'OddBits Games',
    nav: {
      about: 'About',
      contact: 'Contact',
      games: 'Games',
      team: 'Team',
      language: 'Switch Language',
      theme: 'Switch Theme'
    },
    gamesSection: {
      title: 'Our Games'
    },
    games: [
      {
        id: 1,
        title: 'Hagh Ba Kiye?',
        imageUrl: 'https://i.postimg.cc/wB8KrzmX/HBK.png',
        story: 'A completely new experience in the role of a judge. Decide complex social situations, reason with people, and convince them that you are right.',
        platforms: ['Android', 'Myket', 'Bazaar'],
        category: 'android',
      },
      {
        id: 2,
        title: 'Void Echoes',
        imageUrl: voidEchoesImg,
        story: 'In the silent depths of space, a derelict starship broadcasts a distress signal. You are the lone salvager who answers the call, only to discover a dark ancient secret.',
        platforms: ['Windows', 'Steam'],
        category: 'windows',
      },
      /*{
        id: 3,
        title: 'Glyphwood',
        imageUrl: glyphwoodImg,
        story: 'The ancient forest is dying, its magical roots fading. A young keeper learns to communicate with nature through glyphs to restore the lost light.',
        platforms: ['Windows', 'Epic Games'],
        category: 'windows',
      },
      {
        id: 4,
        title: 'Cyber Pulse',
        imageUrl: cyberPulseImg,
        story: 'Hack through neon corridors, outrun rogue AI security, and rewrite the virtual grid in this fast-paced neon cyberpunk adventure.',
        platforms: ['Windows'],
        category: 'windows',
      },
      {
        id: 5,
        title: 'Hex Puzzle Match',
        imageUrl: hexPuzzleImg,
        story: 'Relax your mind, manipulate cute hexagonal pieces, and match mystical color arrays in hundreds of cozy, meditative puzzle levels.',
        platforms: ['Android', 'Google Play'],
        category: 'android',
      },
      {
        id: 6,
        title: 'Shadow Run',
        imageUrl: shadowRunImg,
        story: 'Dash and leap across minimalist ancient ruins, dodging perilous shadows and collecting fragments of the broken sun.',
        platforms: ['Android'],
        category: 'android',
      }*/
    ],
    about: {
      title: 'About OddBits',
      text: "OddBits Games is a passionate, indie studio dedicated to creating unique and memorable gaming experiences. We believe in the power of storytelling, innovative gameplay, and worlds that spark the imagination. Our small team of dreamers and developers pour their hearts into every pixel and line of code to create games that will stay in your mind long after you put down the controller.",
    },
    team: {
      title: 'Meet Our Team',
      subtitle: 'The passionate creators and dreamers behind OddBits Games',
      members: [
        {
          name: 'Ahmad Mirzayee',
          role: 'Developer & Designer',
          imageName: 'ahmad'
        },
        {
          name: 'Omid Behzad Bonab',
          role: 'Designer & Ideator',
          imageName: 'omid'
        }
      ]
    },
    contact: {
      title: 'Get In Touch',
      description: "Have a question, a brilliant idea, or just want to say hello? We'd love to hear from you. We're always on the lookout for new talent and exciting collaborations.",
      email: 'Email',
      socialFollow: 'Follow us on our social channels',
    },
    gameCard: {
        platforms: 'Platforms:'
    }
  },
  fa: {
    studioName: 'آدبیتس گیمز',
    nav: {
      about: 'درباره ما',
      contact: 'تماس با ما',
      games: 'بازی‌ها',
      team: 'اعضای تیم',
      language: 'تغییر زبان',
      theme: 'تغییر پوسته'
    },
    gamesSection: {
      title: 'بازی‌های ما'
    },
    games: [
      {
        id: 1,
        title: 'حق با کیه؟',
        imageUrl: 'https://i.postimg.cc/wB8KrzmX/HBK.png',
        story: 'یک تجربه کاملاً جدید در نقش یک قاضی. در مقام قاضی یک سری موقعیت‌های اجتماعی را قضاوت کنید، با مردم استدلال کنید و آن‌ها را متقاعد کنید که حق با شماست.',
        platforms: ['اندروید', 'مایکت', 'بازار'],
        category: 'android',
      },
      {
        id: 2,
        title: 'پژواک‌های پوچی',
        imageUrl: voidEchoesImg,
        story: 'در اعماق خاموش فضا، یک کشتی فضایی متروکه سیگنال اضطراری پخش می‌کند. شما تنها ناجی هستید که به این تماس پاسخ می‌دهید، اما متوجه می‌شوید که پاسخ این راز تاریک را با چشمان خود باید ببینید.',
        platforms: ['ویندوز', 'استیم'],
        category: 'windows',
      },
      /*{
        id: 3,
        title: 'جنگل گلیف',
        imageUrl: glyphwoodImg,
        story: 'جنگل باستانی در حال مرگ است و ریشه‌های جادویی آن در حال محو شدن. یک نگهبان جوان یاد می‌گیرد که از طریق گلیف‌ها با طبیعت ارتباط برقرار کند تا کلید نور گمشده را بازگرداند.',
        platforms: ['ویندوز', 'اپیک گیمز'],
        category: 'windows',
      },
      {
        id: 4,
        title: 'نبض سایبر',
        imageUrl: cyberPulseImg,
        story: 'از میان دالان‌های نئونی هک کنید، از دست هوش مصنوعی امنیتی سرکش فرار کنید و شبکه مجازی را در این بازی رانندگی و اکشن تند و تیز نئونی بازنویسی کنید.',
        platforms: ['ویندوز'],
        category: 'windows',
      },
      {
        id: 5,
        title: 'پازل هگز',
        imageUrl: hexPuzzleImg,
        story: 'ذهن خود را آرام کنید، قطعات هگز ضلعی زیبا را مرتب کنید و در صدها مرحله پازل آرامش‌بخش، الگوهای رنگی جادویی بسازید.',
        platforms: ['اندروید', 'گوگل پلی'],
        category: 'android',
      },
      {
        id: 6,
        title: 'دویدن در سایه',
        imageUrl: shadowRunImg,
        story: 'از میان ویرانه‌های باستانی مینیمالیستی بدوید و بپرید، از سایه‌های خطرناک عبور کنید و تکه‌های خورشید شکسته را جمع‌آوری کنید.',
        platforms: ['اندروید'],
        category: 'android',
      }*/
    ],
    about: {
      title: 'درباره آدبیتس',
      text: "آدبیتس گیمز یک استودیوی مستقل و پرشور است که به ساخت تجربیات بازی منحصر به فرد و به یاد ماندنی اختصاص دارد. ما به قدرت داستان‌گویی، گیم‌پلی نوآورانه و دنیاهایی که تخیل را برمی‌انگیزند، ایمان داریم. تیم کوچک ما از رویاپردازان و توسعه‌دهندگان، قلب خود را در هر پیکسل و خط کد می‌ریزند تا بازی‌هایی بسازند که مدت‌ها پس از زمین گذاشتن کنترلر در ذهن شما باقی بمانند.",
    },
    team: {
      title: 'اعضای تیم ما',
      subtitle: 'رویاپردازان و سازندگان پرشور بازی‌های آدبیتس',
      members: [
        {
          name: 'احمد میرزائی',
          role: 'طراح و برنامه نویس',
          imageName: 'ahmad'
        },
        {
          name: 'امید بهزاد بناب',
          role: 'طراح و ایده‌پرداز',
          imageName: 'omid'
        }
      ]
    },
    contact: {
      title: 'در تماس باشید',
      description: 'سوالی دارید، ایده‌ای درخشان به ذهنتان رسیده، یا فقط می‌خواهید سلامی کنید؟ ما دوست داریم از شما بشنویم. ما همیشه به دنبال استعدادهای جدید و همکاری‌های هیجان‌انگیز هستیم.',
      email: 'ایمیل',
      socialFollow: 'ما را در شبکه های اجتماعی دنبال کنید',
    },
     gameCard: {
        platforms: 'پلتفرم‌ها:'
    }
  },
};

export const CONTACT_INFO = {
  email: 'contact@oddbitsgames.com',
  youtube: 'https://www.youtube.com/@OddBitsGames',
  instagram: 'https://www.instagram.com/oddbitsgames?igsh=MWUxY3FuZDdkOXh4Ng==',
  twitterX: 'https://x.com/oddbitsgames',
};

export const LOGO_URL = "https://i.postimg.cc/0Q8NMY9s/Logo.png";
export const LOGO_URL_DARK = "https://i.postimg.cc/KvfrVD3J/Layer-5-300x.png";
export const INTRO_LOGO_URL = "https://i.postimg.cc/rpBkwsBk/Layer-6-300x.png";
export const INTRO_LOGO_URL_DARK = "https://i.postimg.cc/CMnLF1kf/Asset-7-300x.png";

export const InfoIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
    </svg>
);

export const MailIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
);

export const GamesIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
    </svg>
);

export const LanguageIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
    </svg>
);

export const YoutubeIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M21.532 6.536a2.5 2.5 0 0 0-1.789-1.789C18.25 4.5 12 4.5 12 4.5s-6.25 0-7.743.247a2.5 2.5 0 0 0-1.789 1.789C2.22 7.99 2.22 12 2.22 12s0 4.01.248 5.464a2.5 2.5 0 0 0 1.789 1.789C6.25 19.5 12 19.5 12 19.5s6.25 0 7.743-.247a2.5 2.5 0 0 0 1.789-1.789c.248-1.454.248-5.464.248-5.464s0-4.01-.248-5.464z" />
        <path d="m9.75 15.11 5.625-3.11-5.625-3.11v6.22z" fill="currentColor" stroke="none" />
    </svg>
);

export const InstagramIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" stroke="none"></circle>
    </svg>
);

export const XIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
    >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
    </svg>
);

export const SunIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" strokeWidth="2" />
    <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" strokeWidth="2" />
    <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" strokeWidth="2" />
    <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const MoonIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
    </svg>
);