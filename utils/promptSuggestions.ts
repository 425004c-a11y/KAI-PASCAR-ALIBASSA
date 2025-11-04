import { GoogleGenAI, Type } from "@google/genai";

export const fetchPromptSuggestions = async (): Promise<string[]> => {
    if (!process.env.API_KEY) {
        console.warn("API_KEY environment variable not set. Cannot fetch suggestions.");
        return [];
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Generate 12 diverse and inspiring prompts for an AI architectural rendering engine. Include a mix of styles (e.g., Brutalist, Deconstructivist, Art Deco), environments (e.g., coastal, forest, urban), lighting (e.g., golden hour, overcast, foggy morning), and materials (e.g., weathered concrete, polished marble, Corten steel).",
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING,
                        description: "A creative prompt for architectural rendering.",
                    },
                },
            },
        });

        const jsonText = response.text.trim();
        const suggestions = JSON.parse(jsonText);
        
        if (Array.isArray(suggestions) && suggestions.every(s => typeof s === 'string')) {
            return suggestions;
        } else {
            throw new Error("Invalid format for suggestions received from API.");
        }
    } catch (error) {
        console.error("Error fetching prompt suggestions from Gemini API:", error);
        return [];
    }
};