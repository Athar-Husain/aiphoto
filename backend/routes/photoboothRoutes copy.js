import express from "express";

import multer from "multer";
import path from "path";
import {
  processPhoto,
  getCount,
} from "../controllers/photobooth.controller.js";
// import { upload } from "../services/storage.service.js";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "public", "uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `upload_${Date.now()}${ext}`);
  },
});

const upload = multer({ storage });

const router = express.Router();

router.post("/process", upload.single("image"), processPhoto);
router.get("/count", getCount);

export default router;
