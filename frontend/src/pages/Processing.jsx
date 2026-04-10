// src/pages/Processing.jsx
export default function Processing() {
  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden font-['Inter']">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/20 via-transparent to-blue-900/20 animate-pulse" />

      {/* Main Core Loader */}
      <div className="relative w-32 h-32 mb-16">
        {/* Outer Rotating Ring */}
        <div className="absolute inset-0 border-t-2 border-b-2 border-purple-500 rounded-full animate-spin duration-700" />
        {/* Inner Counter-Rotating Ring */}
        <div className="absolute inset-4 border-l-2 border-r-2 border-blue-400 rounded-full animate-spin duration-1000 animate-reverse" />
        {/* Center Glow */}
        <div className="absolute inset-10 bg-white rounded-full blur-md animate-pulse" />
      </div>

      {/* Dynamic Text */}
      <div className="relative z-10 text-center space-y-4">
        <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
          AI Rendering
        </h2>

        <div className="flex flex-col items-center">
          <p className="text-neutral-500 font-bold text-[10px] tracking-[0.4em] uppercase mb-4">
            Analyzing Facial Topology
          </p>

          {/* Progress Bar */}
          <div className="w-48 h-[2px] bg-neutral-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-blue-400 animate-[loading_2s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>

      {/* Floating Particles (CSS Only) */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" />
        <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-purple-500 rounded-full animate-ping delay-700" />
        <div className="absolute top-1/2 right-1/2 w-1 h-1 bg-blue-400 rounded-full animate-ping delay-300" />
      </div>
    </div>
  );
}
