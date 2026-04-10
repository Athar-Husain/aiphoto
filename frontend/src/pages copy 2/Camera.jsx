import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import CameraView from "../components/CameraView";
import Countdown from "../components/Countdown";

import { usePhoto } from "../context/PhotoContext";

export default function Camera() {
  const webcamRef = useRef(null);
  const navigate = useNavigate();
  const { setImage } = usePhoto();

  const [start, setStart] = useState(false);

  const capture = () => {
    const img = webcamRef.current.getScreenshot();
    setImage(img);
    navigate("/preview");
  };

  return (
    <div className="h-screen relative">
      <CameraView webcamRef={webcamRef} />

      {!start ? (
        <button
          onClick={() => setStart(true)}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 px-8 py-4 bg-blue-600 rounded-xl"
        >
          Start Capture
        </button>
      ) : (
        <Countdown onComplete={capture} />
      )}
    </div>
  );
}
