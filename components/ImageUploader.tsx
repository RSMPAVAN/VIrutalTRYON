
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { CameraIcon } from './icons/CameraIcon';
import { UploadIcon } from './icons/UploadIcon';
import { BackIcon } from './icons/BackIcon';

interface ImageUploaderProps {
  onImageReady: (base64: string) => void;
  description: string;
  sizeReference?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageReady, description, sizeReference }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        onImageReady(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 512, height: 512 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setShowCamera(false);
      alert("Could not access the camera. Please check permissions.");
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    if (showCamera) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [showCamera, startCamera, stopCamera]);


  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        const video = videoRef.current;
        canvasRef.current.width = video.videoWidth;
        canvasRef.current.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setImagePreview(dataUrl);
        onImageReady(dataUrl);
        setShowCamera(false);
      }
    }
  };

  return (
    <div className="w-full p-4 bg-gray-700/50 rounded-xl border-2 border-dashed border-gray-600 flex flex-col items-center justify-center">
      {showCamera ? (
        <div className="w-full max-w-md flex flex-col items-center">
          <video ref={videoRef} autoPlay playsInline className="rounded-lg w-full aspect-square object-cover mb-4" />
          <div className="flex gap-4">
            <button onClick={() => setShowCamera(false)} className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors">
              <BackIcon /> Cancel
            </button>
            <button onClick={handleCapture} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors">
              <CameraIcon /> Capture
            </button>
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </div>
      ) : imagePreview ? (
        <div className="flex flex-col items-center">
          <div className="w-48 h-48 mb-4 border-2 border-purple-400 p-1 rounded-lg shadow-lg">
            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-md" />
          </div>
          {sizeReference && <p className="text-sm text-gray-400 mb-4">{sizeReference}</p>}
          <div className="flex gap-4">
            <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors">
              <UploadIcon /> Change Image
            </button>
            <button onClick={() => setShowCamera(true)} className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors">
              <CameraIcon /> Retake Photo
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center">
          <p className="text-gray-400 mb-4">{description}</p>
          <div className="flex gap-4">
            <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors">
              <UploadIcon /> Upload Image
            </button>
            <button onClick={() => setShowCamera(true)} className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors">
              <CameraIcon /> Open Camera
            </button>
          </div>
        </div>
      )}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
    </div>
  );
};
