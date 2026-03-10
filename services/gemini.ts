
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { DiagnosticResult, AnalysisTab } from "../types";

export const performAnalysis = async (
  tab: AnalysisTab,
  profile: string,
  concern: string,
  base64Image?: string
): Promise<DiagnosticResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const model = base64Image ? 'gemini-3-flash-preview' : 'gemini-3-flash-preview';

  const prompt = `
    Perform a clinical precision ${tab} diagnostic for a user with:
    - Biological Base Profile: ${profile}
    - Targeted Concern: ${concern}
    ${base64Image ? "Please also analyze the provided image to refine the diagnosis." : ""}

    Provide the following in JSON format:
    1. A summary of the condition.
    2. A primary molecular reagent recommendation (e.g. Squalane, Retinol, Niacinamide) with rationale, absorption rate, and dwell time.
    3. A secondary reagent for synergy.
    4. A precise daily and weekly routine with specific steps.
    5. Diet recommendations (items to include and avoid).
  `;

  const response = await ai.models.generateContent({
    model,
    contents: base64Image 
      ? [{ parts: [{ text: prompt }, { inlineData: { mimeType: 'image/jpeg', data: base64Image } }] }]
      : [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          primaryReagent: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              rationale: { type: Type.STRING },
              dwellTime: { type: Type.STRING },
              absorptionRate: { type: Type.STRING }
            }
          },
          secondaryReagent: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              rationale: { type: Type.STRING }
            }
          },
          routine: {
            type: Type.OBJECT,
            properties: {
              am: { type: Type.ARRAY, items: { type: Type.STRING } },
              pm: { type: Type.ARRAY, items: { type: Type.STRING } },
              weekly: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          diet: {
            type: Type.OBJECT,
            properties: {
              include: { type: Type.ARRAY, items: { type: Type.STRING } },
              avoid: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      },
      tools: [{ googleSearch: {} }]
    }
  });

  const rawJson = response.text || "{}";
  const result = JSON.parse(rawJson);
  
  // Extract grounding
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const sources = groundingChunks
    .filter((c: any) => c.web)
    .map((c: any) => ({
      title: c.web.title,
      uri: c.web.uri
    }));

  return { ...result, groundingSources: sources };
};

export const chatWithAi = async (message: string, context: DiagnosticResult) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are a professional clinical dermatologist and trichologist. 
      The current user's profile is: ${JSON.stringify(context)}. 
      Answer questions about their routine, products, or conditions with scientific precision. 
      Always use grounding if looking for specific products.`
    }
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};
