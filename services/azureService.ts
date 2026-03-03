
import { GoogleGenAI } from "@google/genai";
import { AnalysisResult } from '../types';

/**
 * PHOTO DETECTION ANALYSIS
 * Analyzes an image using Gemini and returns structured data.
 */
export const analyzeTacticalAsset = async (base64Image: string, mimeType: string): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Analyze this image as a high-precision spatial recon AI.
  Focus on material composition, spatial dimensions (estimated), and functional category.
  
  Return a JSON object strictly following this structure:
  {
    "asset": "Name of the object",
    "category": "TECH" | "BIO" | "GEO" | "ARCANE" | "CIVILIAN" | "HAZARD" | "TACTICAL",
    "rarity": "COMMON" | "UNCOMMON" | "RARE" | "EPIC" | "LEGENDARY" | "MYTHICAL",
    "value": "Estimated market or tactical value (e.g. $500, 50k Credits)",
    "description": "A detailed 2-3 sentence analysis focusing on materials, wear, and spatial presence.",
    "tactical_metrics": [
      { "label": "Material Density", "value": "Value", "unit": "%", "status": "OPTIMAL" },
      { "label": "Spatial Volume", "value": "Value", "unit": "m³", "status": "NOMINAL" },
      { "label": "Thermal Signature", "value": "Value", "unit": "K", "status": "OPTIMAL" }
    ],
    "hazard_level": "SAFE" | "CAUTION" | "WARNING" | "DANGER" | "CRITICAL"
  }`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json"
    },
  });

  try {
    const text = response.text || '{}';
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};
