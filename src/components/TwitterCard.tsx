import React from 'react';

interface TwitterCardProps {
  title: string;
  description: string;
  image: string;
  domain: string;
  cardType: string;
}

export const TwitterCard: React.FC<TwitterCardProps> = ({ title, description, image, domain, cardType }) => {
  const isLarge = cardType === 'summary_large_image';

  return (
    <div className="w-full max-w-[504px] border border-gray-300 rounded-2xl overflow-hidden bg-white font-sans cursor-pointer hover:bg-gray-50 transition">
      {isLarge && image && (
        <div className="w-full aspect-[1.91/1] border-b border-gray-300 bg-gray-100 overflow-hidden">
          <img src={image} alt="Preview" className="w-full h-full object-cover" />
        </div>
      )}
      
      <div className={`flex ${isLarge ? 'flex-col p-3' : 'flex-row'}`}>
        {!isLarge && image && (
          <div className="w-[130px] h-[130px] border-r border-gray-300 bg-gray-100 flex-shrink-0 overflow-hidden">
            <img src={image} alt="Preview" className="w-full h-full object-cover" />
          </div>
        )}
        
        <div className={`${!isLarge ? 'p-3 flex-1 flex flex-col justify-center overflow-hidden' : ''}`}>
          <div className="text-[13px] text-gray-500 mb-0.5 truncate">{domain}</div>
          <div className="text-[15px] font-bold text-gray-900 leading-tight mb-1 truncate">{title}</div>
          <div className="text-[14px] text-gray-500 line-clamp-2 leading-snug">{description}</div>
        </div>
      </div>
    </div>
  );
};
