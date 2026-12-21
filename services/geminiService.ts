import { ApiError, GoogleGenAI } from "@google/genai";
import { ImageGenerationConfig } from "../types";

type SearchResult =
  | { text: string; sources: { uri: string; title: string }[] }
  | { error: string };

// Singleton instance
let genAIInstance: GoogleGenAI | null = null;

const getGenAI = (): GoogleGenAI | null => {
  if (genAIInstance) return genAIInstance;

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
  if (!API_KEY) {
    console.error("VITE_GEMINI_API_KEY missing in .env.local");
    return null;
  }

  genAIInstance = new GoogleGenAI({ apiKey: API_KEY });
  return genAIInstance;
};

export const searchElementInfo = async (elementName: string, query: string): Promise<SearchResult> => {
  const ai = getGenAI();

  if (!ai) {
    return { error: "Ask AI is unavailable because a Gemini API key is missing." };
  }

  try {
    const useGoogleSearch = import.meta.env.VITE_GEMINI_GOOGLE_SEARCH === 'true';
    const prompt = `Answer this question about the chemical element ${elementName}:\n${query.trim()}\nBe concise and factual.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: useGoogleSearch ? { tools: [{ googleSearch: {} }] } : undefined,
    });

    const text = response.text?.trim();
    if (!text) return { error: "Gemini didn't return an answer. Try rephrasing your question." };

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.flatMap(({ web }) => web?.uri ? [{ uri: web.uri, title: web.title || web.uri }] : []) ?? [];

    return { text, sources };
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) {
      return { error: "Ask AI has reached its Gemini usage limit. Try again later." };
    }

    console.error("Gemini Search Error:", error);
    return { error: "Ask AI couldn't get a response from Gemini. Try again later." };
  }
};

export const generateMnemonicImage = async (
  elementSymbol: string,
  mnemonic: string,
  config?: ImageGenerationConfig
): Promise<string | null> => {
  const ai = getGenAI();

  if (!ai) {
    return null;
  }

  try {
    const model = "gemini-2.0-flash-exp-image-generation";
    const prompt = `Create a simple, colorful visual mnemonic to help students remember the chemical element ${elementSymbol}.
Mnemonic idea: "${mnemonic}".
Style: Flat vector illustration, bright colors, clean shapes, no text, educational poster style.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    return null;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    return null;
  }
};

