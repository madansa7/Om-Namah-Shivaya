
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { ShivaForm } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const fetchShivaForm = async (formName: string): Promise<ShivaForm> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Produce a structured informational card for the following form of Lord Shiva: ${formName}. Focus on historical and textual accuracy.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          primary_name: { type: Type.STRING },
          sanskrit_name: { type: Type.STRING },
          short_title: { type: Type.STRING },
          classification: { type: Type.STRING },
          meaning: { type: Type.STRING },
          canonical_sources: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                url: { type: Type.STRING },
                citation_text: { type: Type.STRING }
              },
              required: ["url", "citation_text"]
            }
          },
          story_summary: { type: Type.STRING },
          iconography: { type: Type.STRING },
          temples_and_images: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          festivals: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          chronology_context: { type: Type.STRING },
          image_prompt: { type: Type.STRING },
          related_figures: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          citations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: [
          "id", "primary_name", "sanskrit_name", "short_title", 
          "classification", "meaning", "canonical_sources", 
          "story_summary", "iconography", "temples_and_images", 
          "festivals", "chronology_context", "image_prompt", 
          "related_figures", "tags", "citations"
        ]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Invalid response from curator.");
  }
};

export const generateFormImage = async (prompt: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `An ancient, hyper-realistic, high-quality digital painting in the style of Indian temple art and Raja Ravi Varma, focusing on divine lighting and sacred geometry: ${prompt}` },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("No image generated");
};
