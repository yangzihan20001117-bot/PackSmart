import { GoogleGenAI } from "@google/genai";
import { TravelDetails, PackingData, PackingCategory } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

// Helper to generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

export const generatePackingList = async (details: TravelDetails): Promise<PackingData> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const modelId = "gemini-2.5-flash";

  const prompt = `
    I am planning a trip. Please generate a comprehensive packing list and a brief weather/travel summary.
    
    Details:
    - Destination: ${details.destination}
    - Dates: ${details.startDate} to ${details.endDate}
    - Intensity/Style: ${details.intensity}
    - Special Notes: ${details.specialConditions || "None"}

    Task:
    1. Use Google Search to find real-time or historical weather forecasts for these dates at this location.
    2. Consider the travel intensity and special notes to suggest specific items (e.g., if "Special Forces" style, suggest comfortable shoes and energy bars; if "Work", suggest chargers and adapters).
    3. Output the result strictly in valid JSON format matching the structure below. Do not use Markdown code blocks.

    Expected JSON Structure:
    {
      "weatherSummary": "A brief summary of expected weather, local events, or traffic warnings based on the dates and location.",
      "categories": [
        {
          "categoryName": "Category Name (e.g., Clothing, Electronics)",
          "items": ["Item 1", "Item 2"]
        }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }], // Use Grounding for weather/events
        // Note: responseMimeType: "application/json" is not supported with tools in this version
      },
    });

    let rawText = response.text;
    if (!rawText) throw new Error("No response from AI");

    // Clean up markdown formatting if present (e.g. ```json ... ```)
    rawText = rawText.replace(/```json\n?/g, "").replace(/```/g, "").trim();

    let parsed;
    try {
        parsed = JSON.parse(rawText);
    } catch (e) {
        console.error("Failed to parse JSON", rawText);
        throw new Error("AI response was not valid JSON. Please try again.");
    }

    // Transform raw strings into our PackingItem interface with IDs
    const transformedCategories: PackingCategory[] = parsed.categories.map((cat: any) => ({
      id: generateId(),
      name: cat.categoryName,
      items: cat.items.map((itemName: string) => ({
        id: generateId(),
        name: itemName,
        checked: false,
      })),
    }));

    return {
      weatherSummary: parsed.weatherSummary,
      categories: transformedCategories,
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate packing list. " + (error as any).message);
  }
};
