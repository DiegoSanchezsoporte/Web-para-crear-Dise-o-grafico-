
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const generateDesignBackground = async (prompt: string, niche: string, style: string = 'modern and minimalist'): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Construct a professional prompt for high-quality design assets
  const enhancedPrompt = `High-resolution professional graphic design background for ${niche}. 
    Theme: ${prompt}. 
    Style: ${style}, clean, commercial quality. 
    NO TEXT, NO LOGOS. Suitable for social media marketing and printing. 
    High contrast, elegant color palette.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: enhancedPrompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned from AI");
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
};
