import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import Photo from "../models/photo.model.js";
import { generateAvatarAI } from "../services/ai.service.js";
import { processFinalImage } from "../services/image.service.js";

export const processPhoto = async (req, res) => {
  try {
    // Check if file exists
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ error: "No image data received" });
    }

    const imageBuffer = req.file.buffer;

    // 1. Save uploaded image (using absolute paths to avoid errors)
    const uploadName = `upload_${uuidv4()}.jpg`;
    const uploadPath = path.join(
      process.cwd(),
      "public",
      "uploads",
      uploadName,
    );

    // This line was failing because imageBuffer was undefined
    fs.writeFileSync(uploadPath, imageBuffer);

    // 2. Gemini prompt
    // const prompt = `
    // Remove the background completely from the subject.
    // Convert into a classical oil painting portrait.
    // Output only subject with tranperent background in the image.
    // `;

    // const prompt = `
    //   Remove the background completely from the subject. the subject should be with transperent background
    //   Convert into a classical oil painting portrait with realistic features.
    //   Output only subject with transpernet background the image.
    // `;

    // Inside photobooth.controller.js
    const prompt = `
  Convert the subject into a classical oil painting portrait.
  IMPORTANT: Replace the entire background with a solid, flat, plain #FF00FF (Magenta) color. 
  The subject must be perfectly cut out against this solid #FF00FF background.
  Output only the subject on the solid color.
`;
    // 3. AI processing
    const aiBuffer = await generateAvatarAI(imageBuffer, prompt);

    // 4. Resize + merge background
    const finalBuffer = await processFinalImage(aiBuffer);

    // 5. Save generated image
    const genName = `gen_${uuidv4()}.jpg`;
    const genPath = path.join(process.cwd(), "public", "generated", genName);
    fs.writeFileSync(genPath, finalBuffer);

    // 6. Response
    const uploadedUrl = `${process.env.BACKEND_URL}/uploads/${uploadName}`;
    const generatedUrl = `${process.env.BACKEND_URL}/generated/${genName}`;

    const photo = await Photo.create({
      uploadedImageUrl: uploadedUrl,
      generatedImageUrl: generatedUrl,
    });

    res.json({
      success: true,
      data: {
        id: photo._id,
        uploadedImageUrl: uploadedUrl,
        generatedImageUrl: generatedUrl,
      },
    });
  } catch (err) {
    console.error("Internal Server Error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const processPhoto1 = async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ error: "No image data received" });
    }

    const imageBuffer = req.file.buffer;
    const genDir = path.join(process.cwd(), "public", "generated");

    // Ensure the output directory exists
    if (!fs.existsSync(genDir)) {
      fs.mkdirSync(genDir, { recursive: true });
    }

    // 1. (Optional) Save original upload - skipped for simplicity

    // 2. Prompt for Gemini
    const prompt = `
      Remove the background completely from the subject. the subject should be with transperent background
      Convert into a classical oil painting portrait with realistic features.
      Output only the image.
    `;

    //     const prompt = `
    //   Transform the subject into a classical oil painting.
    //   IMPORTANT: Completely remove the background and replace it with pure transparency.
    //   Output only the subject. Do not include any background elements or solid colors.
    // `;

    // 3. AI processing
    const aiBuffer = await generateAvatarAI(imageBuffer, prompt);

    // 4. Merge with background (Sharp Processing)
    // The fixed function will return the final merged image buffer.
    const finalBuffer = await processFinalImage(aiBuffer);

    // 5. Save the final generated image
    const genName = `gen_${uuidv4()}.jpg`;
    const genPath = path.join(genDir, genName);
    fs.writeFileSync(genPath, finalBuffer);

    // 6. Response construction
    const generatedUrl = `${process.env.BACKEND_URL}/generated/${genName}`;

    // 7. Save to MongoDB - store the generatedUrl
    const photo = await Photo.create({
      uploadedImageUrl: null, // You can skip saving original or update later
      generatedImageUrl: generatedUrl,
    });

    res.json({
      success: true,
      data: {
        id: photo._id,
        // Send the FINAL merged URL to the frontend
        generatedImageUrl: generatedUrl,
      },
    });
  } catch (err) {
    console.error("Internal Server Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// Count API
export const getCount = async (req, res) => {
  const count = await Photo.countDocuments();
  res.json({ count });
};
