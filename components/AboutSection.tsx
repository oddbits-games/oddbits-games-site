import React from 'react';

interface AboutSectionProps {
    content: {
        title: string;
        text: string;
    };
    logoUrl: string;
    logoUrlDark: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({ content, logoUrl, logoUrlDark }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-5xl font-black text-center text-gray-800 dark:text-gray-100 mb-12">{content.title}</h2>
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2 flex justify-center">
             <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-2xl shadow-lg">
                <img 
                    src={logoUrl} 
                    alt="OddBits Games Logo" 
                    className="w-[250px] md:w-[300px] h-auto object-contain transition-transform duration-300 hover:scale-105 block dark:hidden" 
                    loading="lazy"
                />
                <img 
                    src={logoUrlDark} 
                    alt="OddBits Games Logo" 
                    className="w-[250px] md:w-[300px] h-auto object-contain transition-transform duration-300 hover:scale-105 hidden dark:block" 
                    loading="lazy"
                />
             </div>
        </div>
        <div className="md:col-span-3">
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
            {content.text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;