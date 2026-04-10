import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-10">AI Photobooth</h1>

      <button
        onClick={() => navigate("/camera")}
        className="px-10 py-4 bg-purple-600 rounded-2xl text-xl"
      >
        START
      </button>
    </div>
  );
}
