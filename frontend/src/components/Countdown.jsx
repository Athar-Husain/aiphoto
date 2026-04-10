// src/components/Countdown.jsx
import { useEffect, useState } from "react";

export default function Countdown({ onComplete }) {
  const [count, setCount] = useState(5);

  useEffect(() => {
    if (count === 0) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => setCount(count - 1), 1000);
    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center w-40 h-40">
        {/* Animated Background Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-white/10"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray="440"
            strokeDashoffset={440 - (440 * count) / 5}
            className="text-purple-500 transition-all duration-1000 ease-linear"
          />
        </svg>

        {/* Pulsing Number */}
        <span
          key={count}
          className="text-8xl font-black text-white animate-[ping_1s_cubic-bezier(0,0,0.2,1)_infinite] absolute"
        >
          {count}
        </span>
        <span className="text-8xl font-black text-white relative z-10">
          {count}
        </span>
      </div>

      <p className="mt-8 text-white font-bold tracking-[0.3em] uppercase text-xs">
        Preparing AI Lens
      </p>
    </div>
  );
}
