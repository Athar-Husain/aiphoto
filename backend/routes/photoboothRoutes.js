import express from "express";
import {
  processPhoto,
  getCount,
} from "../controllers/photobooth.controller.js";
import multer from "multer";

// FIX: Change diskStorage to memoryStorage
// This keeps the file in RAM so req.file.buffer is available
const storage = multer.memoryStorage();
const upload = multer({ storage });

const router = express.Router();

router.post("/process", upload.single("image"), processPhoto);
router.get("/count", getCount);

export default router;
