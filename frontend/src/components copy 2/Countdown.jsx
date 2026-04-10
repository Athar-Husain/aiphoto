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
  }, [count]);

  return (
    <div className="absolute inset-0 flex items-center justify-center text-9xl font-bold bg-black/70">
      {count}
    </div>
  );
}
