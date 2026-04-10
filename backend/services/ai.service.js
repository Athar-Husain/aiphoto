// src/services/ai.service.js
import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing! Add it to your .env");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const generateAvatarAI = async (imageBuffer, promptText) => {
  try {
    // Prepare the prompt array
    const prompt = [
      { text: promptText },
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBuffer.toString("base64"),
        },
      },
    ];

    // Call the Gemini API
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-image-preview",
      contents: prompt,
    });

    // Validate response structure
    if (!response.candidates || response.candidates.length === 0) {
      throw new Error(
        "AI returned no candidates. Check safety filters or API quota.",
      );
    }

    // Extract the generated image part
    const part = response.candidates[0].content.parts.find((p) => p.inlineData);

    if (!part) {
      throw new Error(
        "No image data found in AI response. The model may have returned text instead.",
      );
    }

    return Buffer.from(part.inlineData.data, "base64");
  } catch (error) {
    console.error("Gemini AI Error:", error.message);
    throw error;
  }
};
