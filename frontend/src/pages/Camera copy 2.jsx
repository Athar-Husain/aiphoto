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

  // "environment" = Back Camera (Default), "user" = Front/Selfie Camera
  const [facingMode, setFacingMode] = useState("environment");

  const toggleCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  const capture = () => {
    const img = webcamRef.current.getScreenshot();
    setImage(img);
    navigate("/preview");
  };

  return (
    <div className="h-screen w-full bg-neutral-950 flex flex-col items-center justify-center p-4 md:p-10 font-['Inter']">
      <div className="relative w-full max-w-5xl aspect-[3/4] md:aspect-video rounded-[2rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/5 bg-black">
        {/* CRITICAL: key={facingMode} forces the hardware to re-initialize on switch */}
        <CameraView
          key={facingMode}
          webcamRef={webcamRef}
          facingMode={facingMode}
        />

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 inset-x-0 p-6 flex justify-between items-start bg-gradient-to-b from-black/60 to-transparent">
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
              <div
                className={`w-2 h-2 rounded-full ${start ? "bg-red-500 animate-pulse" : "bg-emerald-500"}`}
              />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
                {start ? "Session Active" : "Camera Ready"}
              </span>
            </div>

            <div className="flex gap-3 pointer-events-auto">
              {!start && (
                <button
                  onClick={toggleCamera}
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all active:scale-90"
                  title="Switch Camera"
                >
                  <svg
                    className="w-5 h-5 text-white"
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
                </button>
              )}

              <button
                onClick={() => navigate("/")}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Studio Brackets */}
          <div className="absolute inset-10 border-l border-t border-white/20 w-12 h-12 rounded-tl-lg" />
          <div className="absolute top-10 right-10 border-r border-t border-white/20 w-12 h-12 rounded-tr-lg" />
          <div className="absolute bottom-10 left-10 border-l border-b border-white/20 w-12 h-12 rounded-bl-lg" />
          <div className="absolute bottom-10 right-10 border-r border-b border-white/20 w-12 h-12 rounded-br-lg" />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-10 flex justify-center bg-gradient-to-t from-black/80 via-transparent to-transparent">
          {!start ? (
            <button
              onClick={() => setStart(true)}
              className="group flex items-center gap-4 px-10 py-5 bg-white rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            >
              <div className="w-4 h-4 bg-red-600 rounded-full group-hover:scale-125 transition-transform" />
              <span className="text-black font-black uppercase tracking-tight text-lg">
                Capture Portrait
              </span>
            </button>
          ) : (
            <div className="flex flex-col items-center">
              <div className="bg-black/60 backdrop-blur-xl px-12 py-8 rounded-[3rem] border border-white/10 shadow-2xl">
                <Countdown onComplete={capture} />
              </div>
              <p className="mt-6 text-white/60 font-medium tracking-wide animate-pulse">
                Hold still for the AI scan...
              </p>
            </div>
          )}
        </div>
      </div>

      {!start && (
        <div className="mt-8 flex gap-12 text-neutral-500 font-bold text-[10px] uppercase tracking-[0.2em]">
          <span>Good Lighting</span>
          <span>Face Forward</span>
          <span>No Busy Backgrounds</span>
        </div>
      )}
    </div>
  );
}
