import mongoose from "mongoose";

const photoSchema = new mongoose.Schema(
  {
    uploadedImageUrl: {
      type: String,
      required: true, // from /uploads
    },
    generatedImageUrl: {
      type: String,
      required: true, // from /generated
    },
  },
  { timestamps: true },
);

const Photo = mongoose.model("Photo", photoSchema);
export default Photo;
