import Webcam from "react-webcam";

export default function CameraView({ webcamRef, facingMode }) {
  // We use the facingMode passed from the parent instead of hardcoding "user"
  const videoConstraints = {
    width: 1920,
    height: 1080,
    facingMode: facingMode,
  };

  return (
    <div className="relative w-full h-full bg-black group">
      <Webcam
        ref={webcamRef}
        audio={false}
        // Mirror only for the front camera (user), not the back (environment)
        mirrored={facingMode === "user"}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        className="w-full h-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
      />

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%]" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />
    </div>
  );
}
