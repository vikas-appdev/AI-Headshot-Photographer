
import React from 'react';
import type { HeadshotStyle } from '../types';

interface StyleSelectorProps {
  styles: HeadshotStyle[];
  selectedStyleId: string | null;
  onStyleSelect: (style: HeadshotStyle) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ styles, selectedStyleId, onStyleSelect }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {styles.map((style) => (
          <div
            key={style.id}
            onClick={() => onStyleSelect(style)}
            className={`cursor-pointer rounded-lg overflow-hidden relative group transform transition-transform duration-300 hover:scale-105 ${selectedStyleId === style.id ? 'ring-4 ring-cyan-400' : 'ring-2 ring-transparent'}`}
          >
            <img src={style.thumbnail} alt={style.name} className="w-full h-24 object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <p className="text-white text-center font-semibold p-1">{style.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
