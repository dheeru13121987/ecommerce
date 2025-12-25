
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  // Coding Guidelines: Creating a fresh instance for each request ensures the application 
  // always utilizes the most current API key available from the environment.
  
  async generateProductDescription(productName: string, category: string, keywords: string[]): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a compelling, SEO-friendly product description for: ${productName}. 
                  Category: ${category}. 
                  Include these keywords: ${keywords.join(', ')}. 
                  Tone: Professional yet engaging. 
                  Length: 2-3 short paragraphs.`,
      });
      return response.text || "Could not generate description.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "An error occurred while generating the description.";
    }
  }

  async analyzeStorePerformance(salesData: any): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this sales data and provide 3 key insights for the business owner: ${JSON.stringify(salesData)}. Keep it concise.`,
      });
      return response.text || "No insights available.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Error analyzing data.";
    }
  }
}

export const gemini = new GeminiService();
