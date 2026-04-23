/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeNotebookImage(base64Image: string) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    Tu es un expert comptable spécialisé dans le secteur informel africain. 
    Analyse cette photo de registre ou de cahier de vente.
    Même si le cahier est désordonné ou écrit à la main, fais de ton mieux pour extraire les informations clés.
    
    Extrais :
    1. La date (format YYYY-MM-DD, si non trouvée utilise la date du jour).
    2. Le total des ventes (somme totale).
    3. Les crédits accordés aux clients (dettes des clients).
    4. Les dépenses de stock (achats de marchandises).
    
    Réponds TOUJOURS au format JSON.
  `;

  const prompt = "Analyse ce registre et extrais les données comptables structurées.";

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image.split(',')[1] || base64Image,
              },
            },
          ],
        },
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            date: { type: Type.STRING, description: "Date of the records" },
            totalSales: { type: Type.NUMBER, description: "Sum of all sales" },
            credits: { type: Type.NUMBER, description: "Total credit given to customers" },
            stockExpenses: { type: Type.NUMBER, description: "Total spent on stock/goods" },
            notes: { type: Type.STRING, description: "Brief summary of what was found" }
          },
          required: ["date", "totalSales", "credits", "stockExpenses"]
        }
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}
