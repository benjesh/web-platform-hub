
import React from 'react';
import { Platform } from '../types';

interface PlatformCardProps {
  platform: Platform;
}

const PlatformCard: React.FC<PlatformCardProps> = ({ platform }) => {
  const cardClasses = `group relative flex flex-col items-center justify-center p-6 text-center rounded-xl overflow-hidden transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl ${platform.hoverColor}`;
  
  const logoWrapperClasses = `relative flex items-center justify-center w-20 h-20 rounded-full transition-colors duration-300 ${platform.bgColor}`;

  return (
    <a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className="focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-cyan-400 rounded-xl"
    >
      <div className={cardClasses}>
        <div className="absolute inset-0 bg-slate-800"></div>
        <div className="relative z-10 flex flex-col items-center">
          <div className={logoWrapperClasses}>
            <div className="w-12 h-12">
              {platform.logo}
            </div>
          </div>
          <h3 className="mt-4 font-bold text-lg text-slate-200">{platform.name}</h3>
        </div>
      </div>
    </a>
  );
};

export default PlatformCard;
   