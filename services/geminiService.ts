
import { GoogleGenAI } from "@google/genai";

/**
 * Enhanced greeting generator using Gemini.
 * Makes the checkout experience feel more personalized and professional.
 */
export const getEnhancedGreeting = async (baseText: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return baseText; // Fallback to base text if API key is missing
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Transform this simple checkout message into a polite, professional, and friendly Indonesian customer greeting for a high-end online shop: "${baseText}". Make it clear and concise.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 100,
      }
    });

    return response.text.trim() || baseText;
  } catch (error) {
    console.warn("Gemini service failed, using fallback text.");
    return baseText;
  }
};
