import React from 'react';
import { CONTACT_INFO, YoutubeIcon, InstagramIcon, XIcon, MailIcon } from '../constants';

interface ContactSectionProps {
    content: {
        title: string;
        description: string;
        email: string;
        socialFollow: string;
    }
}

const ContactSection: React.FC<ContactSectionProps> = ({ content }) => {
  return (
    <div className="p-8 max-w-4xl mx-auto flex flex-col items-center text-center">
      <h2 className="text-5xl font-black text-gray-800 dark:text-gray-100 mb-6">{content.title}</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-12 max-w-2xl">
        {content.description}
      </p>
      
      <div className="w-full max-w-sm mb-12">
        <a href={`mailto:${CONTACT_INFO.email}`} className="[direction:ltr] group flex items-center justify-center gap-4 w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <MailIcon className="w-8 h-8 text-blue-600 dark:text-blue-400"/>
            <div>
              <p className="font-semibold text-left text-gray-500 dark:text-gray-400 text-sm">{content.email}</p>
              <p className="text-lg font-semibold text-gray-800 dark:text-gray-200 keep-font">{CONTACT_INFO.email}</p>
            </div>
        </a>
      </div>

      <p className="text-gray-500 dark:text-gray-400 mb-6">{content.socialFollow}</p>
      <div className="[direction:ltr] flex items-center gap-8">
        <a href={CONTACT_INFO.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 transform hover:scale-125 transition-all duration-300">
          <YoutubeIcon className="w-10 h-10" />
        </a>
        <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-500 dark:text-gray-400 hover:text-pink-600 dark:hover:text-pink-500 transform hover:scale-125 transition-all duration-300">
          <InstagramIcon className="w-10 h-10" />
        </a>
        <a href={CONTACT_INFO.twitterX} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transform hover:scale-125 transition-all duration-300">
          <XIcon className="w-9 h-9" />
        </a>
      </div>
    </div>
  );
};

export default ContactSection;