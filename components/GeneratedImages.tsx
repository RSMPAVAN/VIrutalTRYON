import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';

interface GeneratedImagesProps {
  images: string[];
  occasionName?: string;
}

const ImageCard: React.FC<{ src: string; index: number }> = ({ src, index }) => {
  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = src;
    link.download = `virtual-try-on-${index + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative group aspect-square overflow-hidden rounded-lg shadow-xl border-2 border-gray-700 w-full">
      <img src={src} alt={`Generated result ${index + 1}`} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <button
          onClick={downloadImage}
          className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg backdrop-blur-sm"
          aria-label={`Download image ${index + 1}`}
        >
          <DownloadIcon />
          Download
        </button>
      </div>
    </div>
  );
};


export const GeneratedImages: React.FC<GeneratedImagesProps> = ({ images, occasionName }) => {
  const standardImages = images.slice(0, 2);
  const occasionImage = images.length > 2 ? images[2] : null;

  return (
    <div className="w-full">
        <h2 className="text-3xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">Your Magical Results</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-4xl mx-auto">
            {standardImages.map((imgSrc, index) => (
                <ImageCard key={index} src={imgSrc} index={index} />
            ))}
        </div>
        
        {occasionImage && occasionName && (
            <div className="mt-10">
                <h3 className="text-2xl font-bold text-center mb-4 text-gray-200">
                    Your Occasion: <span className="text-purple-400">{occasionName}</span>
                </h3>
                <div className="w-full max-w-2xl mx-auto">
                    <ImageCard src={occasionImage} index={2} />
                </div>
            </div>
        )}
    </div>
  );
};
