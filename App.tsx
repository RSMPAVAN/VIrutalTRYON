
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { GeneratedImages } from './components/GeneratedImages';
import { Loader } from './components/Loader';
import { generateVirtualTryOnImages } from './services/geminiService';
import { OccasionSelector } from './components/OccasionSelector';
import { OCCASION_OPTIONS } from './constants';
import type { OccasionOption } from './types';


const App: React.FC = () => {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [ornamentImage, setOrnamentImage] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionOption | null>(null);

  const handleImageReady = (imageBase64: string) => {
    setUserImage(imageBase64);
    setError(null);
    setGeneratedImages([]);
  };
  
  const handleOrnamentReady = (imageBase64: string) => {
    setOrnamentImage(imageBase64);
    setError(null);
    setGeneratedImages([]);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!userImage || !ornamentImage) {
      setError('Please provide your photo and an ornament photo.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const images = await generateVirtualTryOnImages(userImage, ornamentImage, selectedOccasion?.description);
      setGeneratedImages(images);
    } catch (err)
 {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred while generating images.');
    } finally {
      setIsLoading(false);
    }
  }, [userImage, ornamentImage, selectedOccasion]);

  const handleReset = () => {
    setUserImage(null);
    setOrnamentImage(null);
    setGeneratedImages([]);
    setError(null);
    setIsLoading(false);
    setSelectedOccasion(null);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Gemini Virtual Try-On
          </h1>
          <p className="text-gray-400 mt-2">Upload your photo, pick a scene, and see the magic happen.</p>
        </header>

        <main className="bg-gray-800/50 rounded-2xl shadow-2xl p-6 sm:p-8 backdrop-blur-sm border border-gray-700">
          {error && <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg mb-6 text-center">{error}</div>}
          
          {isLoading ? (
            <Loader />
          ) : generatedImages.length > 0 ? (
            <div className="flex flex-col items-center">
              <GeneratedImages images={generatedImages} occasionName={selectedOccasion?.name} />
              <button
                onClick={handleReset}
                className="mt-8 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition-colors duration-300"
              >
                Start Over
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-gray-200">1. Your Photo</h2>
                <ImageUploader 
                  onImageReady={handleImageReady} 
                  description="Upload a clear, front-facing photo or use your camera."
                />
              </div>

              {userImage && (
                <div>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-200">2. Upload the Ornament</h2>
                  <ImageUploader 
                    onImageReady={handleOrnamentReady} 
                    description="Upload a clear photo of the jewellery."
                    sizeReference="Title: 51mm x 51mm"
                  />
                </div>
              )}

              {userImage && ornamentImage && (
                  <>
                    <div>
                      <h2 className="text-2xl font-semibold mb-4 text-gray-200">3. Choose an Occasion <span className="text-sm text-gray-400">(Optional)</span></h2>
                      <OccasionSelector
                        options={OCCASION_OPTIONS}
                        selectedOption={selectedOccasion}
                        onSelect={setSelectedOccasion}
                      />
                    </div>
                    <div className="text-center mt-4">
                        <button
                            onClick={handleGenerateClick}
                            disabled={isLoading}
                            className="px-8 py-4 text-lg font-bold text-white rounded-full transition-all duration-300 ease-in-out bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                           Generate the Magic
                        </button>
                    </div>
                  </>
              )}
            </div>
          )}
        </main>
         <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Google Gemini. Images are AI-generated.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
