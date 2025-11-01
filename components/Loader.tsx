
import React, { useState, useEffect } from 'react';

const messages = [
  "Consulting with our virtual stylist...",
  "Adjusting the studio lights...",
  "Finding your best angle...",
  "Polishing the final image...",
  "This might take a moment...",
];

export const Loader: React.FC = () => {
  const [message, setMessage] = useState(messages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = messages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-96 text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
      <p className="mt-6 text-xl text-gray-300 transition-opacity duration-500">{message}</p>
    </div>
  );
};
