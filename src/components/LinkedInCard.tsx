import React from 'react';

interface LinkedInCardProps {
  title: string;
  image: string;
  domain: string;
}

export const LinkedInCard: React.FC<LinkedInCardProps> = ({ title, image, domain }) => {
  return (
    <div className="w-full max-w-[552px] bg-white cursor-pointer font-sans">
      <div className="bg-[#EEF3F8] border border-[#d9e5eb] overflow-hidden">
        {image ? (
          <div className="w-full aspect-[1.91/1] bg-gray-200 overflow-hidden">
            <img src={image} alt="Preview" className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-full aspect-[1.91/1] bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400">No Image</span>
          </div>
        )}
        
        <div className="p-3 bg-[#EEF3F8]">
          <div className="text-sm font-semibold text-black/90 truncate leading-tight mb-0.5">{title}</div>
          <div className="text-xs text-black/60 truncate">{domain}</div>
        </div>
      </div>
    </div>
  );
};
