
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { StyleSelector } from './components/StyleSelector';
import { GeneratedImage } from './components/GeneratedImage';
import { Loader } from './components/Loader';
import { Button } from './components/Button';
import { HEADSHOT_STYLES } from './constants';
import { generateHeadshot } from './services/geminiService';
import type { HeadshotStyle } from './types';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<HeadshotStyle | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUploadedImage(file);
    setUploadedImageUrl(URL.createObjectURL(file));
    setError(null);
  };

  const handleStyleSelect = (style: HeadshotStyle) => {
    setSelectedStyle(style);
    setError(null);
  };
  
  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage || !selectedStyle) {
      setError("Please upload an image and select a style.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const base64Image = await fileToBase64(uploadedImage);
      const result = await generateHeadshot(
        base64Image,
        uploadedImage.type,
        selectedStyle.prompt
      );
      setGeneratedImage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, selectedStyle]);

  const handleReset = () => {
    setUploadedImage(null);
    setSelectedStyle(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
    if(uploadedImageUrl) {
        URL.revokeObjectURL(uploadedImageUrl);
        setUploadedImageUrl(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        {isLoading ? (
          <Loader />
        ) : generatedImage ? (
          <GeneratedImage imageDataUrl={generatedImage} onReset={handleReset} />
        ) : (
          <main>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mt-8">
              <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-semibold text-purple-300">1. Upload Your Selfie</h2>
                <ImageUploader onImageUpload={handleImageUpload} uploadedImage={uploadedImage} uploadedImageUrl={uploadedImageUrl} />
              </div>
              <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-semibold text-cyan-300">2. Select a Style</h2>
                <StyleSelector
                  styles={HEADSHOT_STYLES}
                  selectedStyleId={selectedStyle?.id || null}
                  onStyleSelect={handleStyleSelect}
                />
              </div>
            </div>

            <div className="mt-12 text-center">
              {error && <p className="text-red-400 mb-4">{error}</p>}
              <Button
                onClick={handleGenerate}
                disabled={!uploadedImage || !selectedStyle}
              >
                Generate Headshot
              </Button>
            </div>
          </main>
        )}
      </div>
    </div>
  );
};

export default App;
