// src/services/image.service.js
import sharp from "sharp";
import path from "path";

export const processFinalImage = async (aiBuffer) => {
  // 1. Determine the background frame path using absolute paths
  const framePath =
    Math.random() > 0.5
      ? path.join(process.cwd(), "public", "frames", "orange.png")
      : path.join(process.cwd(), "public", "frames", "blue.png");
  // 2. Prepare the AI portrait (top layer)
  // We resize it to 1500x2100 and ensure it has an alpha channel for transparency
  const portraitResized = await sharp(aiBuffer)
    .resize(1500, 2100, { fit: "cover", position: "center" })
    .ensureAlpha()
    .toBuffer();

  // 3. Create the final image
  // We start with the FRAME as the base (the background)
  const finalImage = await sharp(framePath)
    .resize(1500, 2100) // Ensure the frame is also the correct size
    .composite([
      {
        input: portraitResized, // Place the portrait ON TOP of the frame
        gravity: "center", // Centers it
        blend: "over", // Standard "over" blending for transparency
      },
    ])
    .jpeg({ quality: 95 })
    .toBuffer();

  return finalImage;
};
