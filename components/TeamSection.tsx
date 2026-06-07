import React from 'react';
import ahmadImg from '/src/assets/images/team_sina_1780851185753.png';
import omidImg from '/src/assets/images/team_amir_1780851216578.png';

interface TeamMember {
  name: string;
  role: string;
  imageName: string;
}

interface TeamSectionProps {
  content: {
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
}

const TeamSection: React.FC<TeamSectionProps> = ({ content }) => {
  const getImageSource = (imageName: string) => {
    switch (imageName) {
      case 'ahmad':
        return ahmadImg;
      case 'omid':
        return omidImg;
      default:
        return `https://picsum.photos/seed/${imageName}/300/300`;
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-black text-gray-800 dark:text-gray-100 mb-4 tracking-tight">
          {content.title}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {content.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-8">
        {content.members.map((member, index) => (
          <div 
            key={index}
            className="flex flex-col items-center bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center"
          >
            {/* Box with member photo */}
            <div className="w-48 h-48 rounded-2xl overflow-hidden mb-6 border border-slate-300/50 dark:border-gray-600/50 ring-4 ring-blue-600/10 shadow-inner">
              <img
                src={getImageSource(member.imageName)}
                alt={member.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                loading="lazy"
              />
            </div>

            {/* Name (bold and prominent) */}
            <h3 className="text-xl font-bold text-gray-800 dark:text-blue-200 mb-2 font-sans">
              {member.name}
            </h3>

            {/* Role/Rule (must be thinner than name font!) */}
            <p className="text-sm font-light tracking-wide text-gray-500 dark:text-gray-400">
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSection;
