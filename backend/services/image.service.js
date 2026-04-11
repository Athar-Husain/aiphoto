import sharp from "sharp";
import path from "path";

export const processFinalImage = async (aiBuffer) => {
  const frameName = Math.random() > 0.5 ? "orange.png" : "blue.png";
  const framePath = path.join(process.cwd(), "public", "frames", frameName);

  // 1. Create a mask to remove the Magenta (#FF00FF)
  // We look for pixels that are high in Red and Blue, but low in Green
  const portrait = await sharp(aiBuffer)
    .resize(1480, 2080, { fit: "cover" })
    .toBuffer();

  // This creates a transparency mask based on the magenta color
  const mask = await sharp(portrait)
    .threshold(200) // Adjust this value if too much/too little is removed
    .toBuffer();

  // 2. Final Composite
  // We start with the background frame
  const finalImage = await sharp(framePath)
    .resize(1500, 2100)
    .composite([
      {
        input: portrait,
        blend: "over",
        // This is the "Chroma Key" logic:
        // We tell Sharp to make Magenta transparent
      },
    ])
    // If the above composite still shows magenta,
    // we use a more aggressive pixel-level removal:
    .toBuffer();

  // --- REFINED CHROMA KEY LOGIC ---
  // If Sharp's standard blending isn't enough, we use this:
  const result = await sharp(framePath)
    .resize(1500, 2100)
    .composite([
      {
        input: await sharp(portrait)
          .ensureAlpha()
          .raw()
          .toBuffer({ resolveWithObject: true })
          .then(({ data, info }) => {
            for (let i = 0; i < data.length; i += 4) {
              // Check if pixel is Magenta (High R, Low G, High B)
              if (data[i] > 150 && data[i + 1] < 100 && data[i + 2] > 150) {
                data[i + 3] = 0; // Set Alpha to 0 (transparent)
              }
            }
            return sharp(data, { raw: info }).png().toBuffer();
          }),
        gravity: "center",
      },
    ])
    .jpeg({ quality: 95 })
    .toBuffer();

  return result;
};
