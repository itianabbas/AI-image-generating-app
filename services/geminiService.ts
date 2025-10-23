import { GoogleGenAI, Modality } from "@google/genai";

export async function generateImageFromPrompt(
    prompt: string,
    base64ImageData: string,
    mimeType: string
): Promise<string[]> {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const generateSingleImage = async (): Promise<string> => {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64ImageData,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        const firstPart = response.candidates?.[0]?.content?.parts?.[0];
        if (firstPart && firstPart.inlineData) {
            const base64ImageBytes: string = firstPart.inlineData.data;
            const imageMimeType = firstPart.inlineData.mimeType || 'image/png';
            return `data:${imageMimeType};base64,${base64ImageBytes}`;
        } else {
            throw new Error("No image data found in one of the API responses.");
        }
    };

    try {
        // Generate 3 images in parallel to get different variations
        const imagePromises = [
            generateSingleImage(),
            generateSingleImage(),
            generateSingleImage(),
        ];
        const imageUrls = await Promise.all(imagePromises);
        return imageUrls;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to generate images. Please check your prompt and try again.");
    }
}