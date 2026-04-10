import Webcam from "react-webcam";

export default function CameraView({ webcamRef }) {
  return (
    <Webcam
      ref={webcamRef}
      screenshotFormat="image/jpeg"
      className="w-full h-full object-cover"
    />
  );
}
