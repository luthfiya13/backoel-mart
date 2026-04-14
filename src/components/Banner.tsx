import React from 'react';
import { Banner as BannerType } from '../types';

interface BannerProps {
  banner: BannerType;
}

export const Banner: React.FC<BannerProps> = ({ banner }) => {
  return (
    <div className="w-full aspect-[2/1] flex-shrink-0 rounded-sm overflow-hidden relative mr-2 last:mr-0">
      <img
        src={banner.image}
        alt={banner.title}
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};
