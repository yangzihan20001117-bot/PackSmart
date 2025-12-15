import { GoogleGenAI } from "@google/genai";
import { TravelDetails, PackingData, PackingCategory, Language } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

// Helper to generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

export const generatePackingList = async (details: TravelDetails, language: Language): Promise<PackingData> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const modelId = "gemini-2.5-flash";

  // Map intensity codes to descriptions for the AI
  const intensityMap: Record<string, string> = {
    RELAXED: "Relaxed / Vacation",
    STANDARD: "Standard / Sightseeing",
    INTENSE: "Special Forces / Tight Schedule (High Intensity)",
    LIGHT: "Minimalist / Backpacking"
  };

  const intensityDesc = intensityMap[details.intensity] || details.intensity;

  const prompt = `
    I am planning a trip. Please generate a comprehensive packing list and a brief weather/travel summary.
    
    Current Interface Language: ${language === 'zh' ? 'Chinese (Simplified)' : 'English'}
    
    Details:
    - Destination: ${details.destination}
    - Dates: ${details.startDate} to ${details.endDate}
    - Intensity/Style: ${intensityDesc}
    - Special Notes: ${details.specialConditions || "None"}

    Task:
    1. Use Google Search to find real-time or historical weather forecasts for these dates at this location.
    2. Consider the travel intensity and special notes to suggest specific items.
    3. **Language Rule**: 
       - If the user's input (Destination or Special Notes) is in a specific language (e.g., Japanese, French, Chinese), generate the 'weatherSummary' and 'categories'/'items' in THAT language to match the user's intent.
       - If the input is in English or matches the Interface Language, generate the output in the Interface Language (${language === 'zh' ? 'Chinese' : 'English'}).
       - Ensure the output language is consistent throughout the JSON.

    4. Output the result strictly in valid JSON format matching the structure below. Do not use Markdown code blocks.

    Expected JSON Structure:
    {
      "weatherSummary": "A brief summary of expected weather, local events, or traffic warnings.",
      "categories": [
        {
          "categoryName": "Category Name",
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
        tools: [{ googleSearch: {} }],
      },
    });

    let rawText = response.text;
    if (!rawText) throw new Error("No response from AI");

    // Clean up markdown formatting if present
    rawText = rawText.replace(/```json\n?/g, "").replace(/```/g, "").trim();

    let parsed;
    try {
        parsed = JSON.parse(rawText);
    } catch (e) {
        console.error("Failed to parse JSON", rawText);
        throw new Error("AI response was not valid JSON. Please try again.");
    }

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
