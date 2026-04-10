import sharp from "sharp";
import path from "path";

export const processFinalImage = async (aiBuffer) => {
  const framePath = path.join("public/frames/backgroundimage.png");

  // Resize to 5x7 print (300 DPI)
  const resized = await sharp(aiBuffer)
    .resize(1500, 2100, { fit: "cover" })
    .toBuffer();

  // Merge with background
  const finalImage = await sharp(framePath)
    .resize(1500, 2100)
    .composite([
      {
        input: resized,
        gravity: "center",
      },
    ])
    .jpeg({ quality: 95 })
    .toBuffer();

  return finalImage;
};
