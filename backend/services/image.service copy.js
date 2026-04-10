import sharp from "sharp";
import path from "path";

export const processFinalImage = async (aiBuffer) => {
  // Using absolute path for the frame/background
  const framePath = path.join(
    process.cwd(),
    "public",
    "frames",
    "backgroundimage.png",
  );

  // 1. Resize AI painting to fit the 5x7 ratio (1500x2100)
  const portrait = await sharp(aiBuffer)
    .resize(1500, 2100, { fit: "cover", position: "center" })
    .ensureAlpha() // Keeps transparency if background was removed
    .toBuffer();

  // 2. Merge with the physical frame/background
  const finalImage = await sharp(framePath)
    .resize(1500, 2100)
    .composite([
      {
        input: portrait,
        gravity: "center",
      },
    ])
    .jpeg({ quality: 95 })
    .toBuffer();

  return finalImage;
};
