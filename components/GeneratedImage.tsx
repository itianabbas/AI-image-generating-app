import React from 'react';
import { ImageIcon } from './icons/ImageIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface GeneratedImageProps {
    imageUrls: string[] | null;
    isLoading: boolean;
    error: string | null;
}

const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageUrls, isLoading, error }) => {
    if (isLoading) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center text-center text-gray-400">
                <svg className="animate-spin h-12 w-12 text-indigo-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="font-semibold text-lg">Generating your masterpieces...</p>
                <p className="text-sm">This may take a moment.</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full h-full flex items-center justify-center text-center text-red-400 bg-red-900/20 rounded-lg p-4">
                <div>
                    <p className="font-bold">Generation Failed</p>
                    <p className="text-sm">{error}</p>
                </div>
            </div>
        );
    }

    if (imageUrls && imageUrls.length > 0) {
        return (
            <div className="w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {imageUrls.map((url, index) => (
                        <div key={index} className="flex flex-col items-center gap-3">
                            <div className="w-full aspect-square bg-gray-900/50 rounded-lg overflow-hidden">
                                <img src={url} alt={`Generated portrait ${index + 1}`} className="w-full h-full object-contain" />
                            </div>
                            <a
                                href={url}
                                download={`ai-portrait-${index + 1}.png`}
                                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-105"
                                aria-label={`Download high-quality image ${index + 1}`}
                            >
                                <DownloadIcon className="w-5 h-5" />
                                <span>Download HQ</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-gray-500">
            <ImageIcon className="w-24 h-24" />
            <p className="mt-4 text-lg">Your generated images will appear here.</p>
        </div>
    );
};

export default GeneratedImage;