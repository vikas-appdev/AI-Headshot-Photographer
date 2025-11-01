
import React from 'react';
import { Button } from './Button';

interface GeneratedImageProps {
  imageDataUrl: string;
  onReset: () => void;
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageDataUrl, onReset }) => {
  return (
    <div className="text-center mt-8 animate-fade-in">
      <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">Your AI Headshot is Ready!</h2>
      <div className="max-w-xl mx-auto bg-gray-800 rounded-lg shadow-2xl p-4">
        <img src={imageDataUrl} alt="Generated headshot" className="rounded-lg w-full" />
      </div>
      <div className="mt-8 flex justify-center space-x-4">
        <a
          href={imageDataUrl}
          download="ai-headshot.png"
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 focus:ring-offset-gray-900 transition-all duration-300"
        >
          Download Image
        </a>
        <Button onClick={onReset} variant="secondary">
          Create Another
        </Button>
      </div>
    </div>
  );
};
