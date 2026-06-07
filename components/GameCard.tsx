import React, { useState } from 'react';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  labels: {
      platforms: string;
  };
  language?: 'en' | 'fa';
}

const getFormattedPlatforms = (platforms: string[], isRtl: boolean): string[] => {
  const result: string[] = [];
  
  let hasStore = false;
  
  // Checking store tags in any casing or Persian matching
  const hasSteam = platforms.some(p => p.toLowerCase() === 'steam' || p === 'استیم');
  const hasEpic = platforms.some(p => p.toLowerCase() === 'epic games' || p === 'اپیک گیمز');
  const hasBazaar = platforms.some(p => p.toLowerCase() === 'bazaar' || p === 'بازار');
  const hasMyket = platforms.some(p => p.toLowerCase() === 'myket' || p === 'مایکت');
  const hasPlay = platforms.some(p => p.toLowerCase() === 'google play' || p === 'گوگل پلی');

  if (isRtl) {
    if (hasSteam) {
      result.push('ویندوز (استیم)');
      hasStore = true;
    }
    if (hasEpic) {
      result.push('ویندوز (اپیک گیمز)');
      hasStore = true;
    }
    if (hasBazaar) {
      result.push('اندروید (کافه بازار)');
      hasStore = true;
    }
    if (hasMyket) {
      result.push('اندروید (مایکت)');
      hasStore = true;
    }
    if (hasPlay) {
      result.push('اندروید (گوگل پلی)');
      hasStore = true;
    }
    
    if (!hasStore) {
      platforms.forEach(p => {
        if (p.toLowerCase() === 'windows' || p === 'ویندوز') {
          result.push('ویندوز');
        } else if (p.toLowerCase() === 'android' || p === 'اندروید') {
          result.push('اندروید');
        } else {
          result.push(p);
        }
      });
    }
  } else {
    if (hasSteam) {
      result.push('Windows (Steam)');
      hasStore = true;
    }
    if (hasEpic) {
      result.push('Windows (Epic Games)');
      hasStore = true;
    }
    if (hasBazaar) {
      result.push('Android (Bazzar)');
      hasStore = true;
    }
    if (hasMyket) {
      result.push('Android (Myket)');
      hasStore = true;
    }
    if (hasPlay) {
      result.push('Android (Google Play)');
      hasStore = true;
    }
    
    if (!hasStore) {
      platforms.forEach(p => {
        if (p === 'ویندوز' || p.toLowerCase() === 'windows') {
          result.push('Windows');
        } else if (p === 'اندروید' || p.toLowerCase() === 'android') {
          result.push('Android');
        } else {
          result.push(p);
        }
      });
    }
  }
  
  return result;
};

const GameCard: React.FC<GameCardProps> = ({ game, labels, language = 'en' }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const isRtl = language === 'fa';
  
  const displayPlatforms = getFormattedPlatforms(game.platforms, isRtl);

  return (
    <div
      className="w-full h-96 [perspective:1000px] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
      aria-label={`Flip card for ${game.title}`}
    >
      <div
        className={`relative w-full h-full [transform-style:preserve-3d] transition-transform duration-700 ${isFlipped ? '[transform:rotateY(180deg)]' : 'group-hover:[transform:rotateY(5deg)_scale(1.05)]'}`}
      >
        {/* Front Face */}
        <div className="absolute w-full h-full [backface-visibility:hidden] rounded-lg overflow-hidden shadow-2xl transition-shadow duration-300 group-hover:shadow-[0_0_25px_5px_rgba(79,70,229,0.4)]">
          <img src={game.imageUrl} alt={game.title} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full p-6">
            <h3 className="text-3xl font-black text-white">{game.title}</h3>
          </div>
        </div>
        
        {/* Back Face */}
        <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gray-800 from-gray-900 to-gray-800 rounded-lg shadow-2xl p-6 flex flex-col justify-between bg-gradient-to-br dark:from-slate-900 dark:to-gray-800">
          <div className="text-white">
            <h4 className="text-2xl font-bold text-white mb-3">{game.title}</h4>
            <p className="text-gray-300 text-base mb-4 leading-relaxed">{game.story}</p>
          </div>
          <div>
            <h5 className="font-semibold text-gray-200 mb-2">{labels.platforms}</h5>
            <div className="flex flex-wrap gap-2">
              {displayPlatforms.map((platform) => (
                <span key={platform} className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCard;