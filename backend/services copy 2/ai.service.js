import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const generateAvatarAI = async (imageBuffer, promptText) => {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents: [
      { text: promptText },
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBuffer.toString("base64"),
        },
      },
    ],
  });

  const part = response.candidates[0].content.parts.find((p) => p.inlineData);

  if (!part) throw new Error("No image generated");

  return Buffer.from(part.inlineData.data, "base64");
};
