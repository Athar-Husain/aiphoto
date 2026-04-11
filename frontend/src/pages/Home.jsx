// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full overflow-hidden bg-neutral-950 flex items-center justify-center font-['Inter']">
      {/* 1. Animated Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px] animate-pulse" />
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px] animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      {/* 2. Content Card */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Decorative Badge */}
        <div className="mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-purple-400">
            Next-Gen AI Experience
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-4 text-white leading-none">
          AI PHOTO
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-[length:200%_auto] animate-gradient-x">
            BOOTH
          </span>
        </h1>

        <p className="max-w-md text-neutral-400 text-lg md:text-xl mb-12 font-medium leading-relaxed">
          Step into the future of portraits. Transform your image into a
          classical masterpiece in seconds.
        </p>

        {/* Main CTA */}
        <button
          onClick={() => navigate("/camera")}
          className="group relative px-12 py-5 bg-white rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
        >
          {/* Button Hover Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <span className="relative z-10 flex items-center gap-3 text-black group-hover:text-white font-black text-xl uppercase tracking-tight">
            Start Experience
            <svg
              className="w-6 h-6 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </span>
        </button>

        {/* Footer info */}
        <div className="mt-16 flex gap-8 text-neutral-600 font-bold text-xs uppercase tracking-[0.3em]">
          <span>Capture</span>
          <span className="text-neutral-800">•</span>
          <span>Transform</span>
          <span className="text-neutral-800">•</span>
          <span>Print</span>
        </div>
      </div>

      {/* 3. Subtle Grid Overlay */}
      {/* <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" /> */}
    </div>
  );
}
