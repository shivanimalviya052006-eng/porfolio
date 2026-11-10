import React from 'react';
import { ScrapbookItem } from '../data/portfolioData';

interface ScrapbookLightboxProps {
  item: ScrapbookItem | null;
  onClose: () => void;
}

export const ScrapbookLightbox: React.FC<ScrapbookLightboxProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#fbfbfc] text-stone-900 rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden my-8 p-6 polaroid-frame">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 text-stone-800 flex items-center justify-center transition-colors cursor-pointer z-20"
          aria-label="Close"
        >
          <span className="material-symbols-outlined text-base">close</span>
        </button>

        {/* 3D Pin Accent */}
        <div className={`pin-3d pin-${item.pinColor} -top-2 left-1/2 -translate-x-1/2`}></div>

        {/* Polaroid Picture */}
        {item.image && (
          <div className="w-full h-72 sm:h-80 bg-stone-900 rounded-sm overflow-hidden mb-4 shadow-inner">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Caption */}
        <div className="text-center font-handwriting text-2xl font-bold text-stone-900 mb-2">
          {item.title}
        </div>

        {item.caption && (
          <div className="text-center font-label-mono text-xs uppercase tracking-widest text-stone-500 mb-3">
            {item.caption}
          </div>
        )}

        <p className="font-body-md text-xs sm:text-sm text-stone-700 leading-relaxed text-center px-4">
          {item.details}
        </p>

        <div className="mt-5 pt-3 border-t border-stone-200 text-center">
          <span className="font-label-mono text-[10px] text-stone-400 uppercase tracking-widest">
            Tactile Studio Scrapbook // Off The Clock
          </span>
        </div>
      </div>
    </div>
  );
};
