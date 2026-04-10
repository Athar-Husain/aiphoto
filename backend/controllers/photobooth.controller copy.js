import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import Photo from "../models/photo.model.js";
import { generateAvatarAI } from "../services/ai.service.js";
import { processFinalImage } from "../services/image.service.js";

export const processPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Image required" });
    }

    // 1. Save uploaded image
    const uploadName = `upload_${uuidv4()}.jpg`;
    const uploadPath = path.join("public/uploads", uploadName);

    fs.writeFileSync(uploadPath, req.file.buffer);

    // 2. Gemini prompt
    const prompt = `
    Remove the background completely from the subject.

    Convert into a classical oil painting portrait:
    - realistic face
    - artistic brush strokes
    - soft lighting
    - centered subject
    - clean edges

    Output only the image.
    `;

    // 3. AI processing
    const aiBuffer = await generateAvatarAI(req.file.buffer, prompt);

    // 4. Resize + merge background
    const finalBuffer = await processFinalImage(aiBuffer);

    // 5. Save generated image
    const genName = `gen_${uuidv4()}.jpg`;
    const genPath = path.join("public/generated", genName);

    fs.writeFileSync(genPath, finalBuffer);

    const uploadedUrl = `${process.env.BASE_URL}/uploads/${uploadName}`;
    const generatedUrl = `${process.env.BASE_URL}/generated/${genName}`;

    // 6. Save to Mongo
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
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// Count API
export const getCount = async (req, res) => {
  const count = await Photo.countDocuments();
  res.json({ count });
};
