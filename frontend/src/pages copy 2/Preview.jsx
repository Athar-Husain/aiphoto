import { useNavigate } from "react-router-dom";
import { usePhoto } from "../context/PhotoContext";
import { processImage } from "../services/api";

export default function Preview() {
  const { image, setGeneratedUrl, setLoading } = usePhoto();

  console.log("image", image);
  const navigate = useNavigate();

  const submit = async () => {
    setLoading(true);
    navigate("/processing");

    const res = await processImage({ image });

    setGeneratedUrl(res.data.data.generatedImageUrl);
    setLoading(false);

    navigate("/result");
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <img src={image} className="h-[70%] rounded-xl" />

      <div className="flex gap-5 mt-5">
        <button
          onClick={() => navigate("/camera")}
          className="px-6 py-3 bg-red-600"
        >
          Retake
        </button>

        <button onClick={submit} className="px-6 py-3 bg-green-600">
          Submit
        </button>
      </div>
    </div>
  );
}
