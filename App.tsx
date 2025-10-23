import React, { useState, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import PromptInput from './components/PromptInput';
import GeneratedImage from './components/GeneratedImage';
import { generateImageFromPrompt } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
    const [referenceImage, setReferenceImage] = useState<File | null>(null);
    const [prompt, setPrompt] = useState<string>(
        "Use the uploaded reference photo for the exact face and hairstyle. Create a cinematic, hyper-realistic portrait of a mature man sitting casually on the side of a beach. He wears a black blazer over a black shirt and black trousers, paired with brown suede boots and dark sunglasses. His pose is relaxed, with one hand resting on his head and the other on his knee, exuding quiet confidence and sophistication."
    );
    const [generatedImageUrls, setGeneratedImageUrls] = useState<string[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!referenceImage || !prompt) {
            setError("Please provide a reference image and a prompt.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedImageUrls(null);

        try {
            const { base64Data, mimeType } = await fileToBase64(referenceImage);
            const imageUrls = await generateImageFromPrompt(prompt, base64Data, mimeType);
            setGeneratedImageUrls(imageUrls);
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    }, [referenceImage, prompt]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
            <main className="container mx-auto p-4 md:p-8">
                <header className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">AI Portrait Generator</h1>
                    <p className="text-gray-400 mt-2 text-lg">Bring your creative visions to life with Gemini.</p>
                </header>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Control Panel */}
                    <div className="bg-gray-800/50 rounded-2xl p-6 shadow-2xl border border-gray-700/50 flex flex-col gap-6">
                        <div>
                            <label className="block text-lg font-semibold mb-2 text-indigo-300">1. Upload Reference Image</label>
                            <ImageUploader onImageSelect={setReferenceImage} />
                        </div>
                        <div>
                             <label className="block text-lg font-semibold mb-2 text-indigo-300">2. Refine Your Prompt</label>
                            <PromptInput value={prompt} onChange={setPrompt} />
                        </div>
                        <button
                            onClick={handleGenerate}
                            disabled={isLoading || !referenceImage}
                            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Generating...
                                </>
                            ) : 'Generate Portraits'}
                        </button>
                    </div>
                    
                    {/* Output Panel */}
                    <div className="bg-gray-800/50 rounded-2xl p-6 shadow-2xl border border-gray-700/50 flex items-center justify-center min-h-[500px]">
                        <GeneratedImage 
                            imageUrls={generatedImageUrls} 
                            isLoading={isLoading} 
                            error={error} 
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;