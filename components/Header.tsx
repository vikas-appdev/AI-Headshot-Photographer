
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center p-4">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
        AI Headshot Photographer
      </h1>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        Turn your casual selfie into a stunning professional headshot. Upload a photo, pick a style, and let AI do the rest.
      </p>
    </header>
  );
};
