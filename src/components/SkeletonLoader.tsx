import React from 'react';

export const SkeletonLoader: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-1.5 p-1.5">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 animate-pulse">
          <div className="aspect-square bg-gray-200" />
          <div className="p-2 space-y-2">
            <div className="h-3 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-200 rounded w-1/2" />
            <div className="flex justify-between">
              <div className="h-2 bg-gray-200 rounded w-1/4" />
              <div className="h-2 bg-gray-200 rounded w-1/4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const BannerSkeleton: React.FC = () => {
  return (
    <div className="flex overflow-x-auto px-4 py-2 no-scrollbar">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="w-[300px] h-[150px] flex-shrink-0 rounded-2xl bg-gray-200 animate-pulse mr-4" />
      ))}
    </div>
  );
};
