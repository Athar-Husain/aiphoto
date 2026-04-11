// src/pages/Preview.jsx
import { useNavigate } from "react-router-dom";
import { usePhoto } from "../context/PhotoContext";
import { processImage } from "../services/api";

export default function Preview() {
  const { image, setGeneratedUrl, setLoading } = usePhoto();
  const navigate = useNavigate();

  const makeBlob = (dataURL) => {
    const parts = dataURL.split(";base64,");
    const contentType = parts[0].split(":")[1];
    const raw = window.atob(parts[1]);
    const uInt8Array = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; ++i) uInt8Array[i] = raw.charCodeAt(i);
    return new Blob([uInt8Array], { type: contentType });
  };

  const submit = async () => {
    try {
      setLoading(true);
      navigate("/processing");
      const imageBlob = makeBlob(image);
      const formData = new FormData();
      formData.append("image", imageBlob, "capture.jpg");

      const res = await processImage(formData);
      setGeneratedUrl(res.data.data.generatedImageUrl);
      setLoading(false);
      navigate("/result");
    } catch (error) {
      console.error("Upload failed:", error);
      setLoading(false);
      navigate("/camera");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-6 font-['Inter']">
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Image Frame */}
        <div className="relative p-3 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform -rotate-1 hover:rotate-0 transition-transform duration-500">
          <div className="relative overflow-hidden aspect-[3/4]">
            <img
              src={image}
              className="w-full h-full object-cover"
              alt="Capture Preview"
            />
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.2)]" />
          </div>
          <div className="h-12 flex items-center justify-center">
            <span className="text-neutral-400 font-medium text-xs tracking-[0.2em] uppercase">
              Draft Scan #001
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full grid grid-cols-2 gap-4 mt-12">
          <button
            onClick={() => navigate("/camera")}
            className="group flex items-center justify-center gap-2 py-4 rounded-2xl bg-neutral-900 border border-white/5 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all font-bold uppercase text-xs tracking-widest"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Retake
          </button>

          <button
            onClick={submit}
            className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-white text-black hover:bg-purple-500 hover:text-white transition-all font-black uppercase text-xs tracking-widest shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
          >
            Enhance with AI
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
