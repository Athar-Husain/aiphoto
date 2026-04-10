import { useNavigate } from "react-router-dom";
import { usePhoto } from "../context/PhotoContext";
import { processImage } from "../services/api";

export default function Preview() {
  const { image, setGeneratedUrl, setLoading } = usePhoto();
  const navigate = useNavigate();

  // Helper to convert Base64 string to a Blob/File
  const makeBlob = (dataURL) => {
    const BASE64_MARKER = ";base64,";
    const parts = dataURL.split(BASE64_MARKER);
    const contentType = parts[0].split(":")[1];
    const raw = window.atob(parts[1]);
    const rawLength = raw.length;
    const uInt8Array = new Uint8Array(rawLength);
    for (let i = 0; i < rawLength; ++i) {
      uInt8Array[i] = raw.charCodeAt(i);
    }
    return new Blob([uInt8Array], { type: contentType });
  };

  const submit = async () => {
    try {
      setLoading(true);
      navigate("/processing");

      const imageBlob = makeBlob(image);
      const formData = new FormData();
      // The name "image" must match upload.single("image") in your backend
      formData.append("image", imageBlob, "capture.jpg");

      const res = await processImage(formData);

      setGeneratedUrl(res.data.data.generatedImageUrl);
      setLoading(false);
      navigate("/result");
    } catch (error) {
      console.error("Upload failed:", error);
      setLoading(false);
      navigate("/camera"); // Redirect back on error
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <img src={image} className="h-[70%] rounded-xl shadow-2xl" alt="Preview" />
      <div className="flex gap-5 mt-5">
        <button onClick={() => navigate("/camera")} className="px-6 py-3 bg-red-600 rounded-lg">
          Retake
        </button>
        <button onClick={submit} className="px-6 py-3 bg-green-600 rounded-lg">
          Submit
        </button>
      </div>
    </div>
  );
}