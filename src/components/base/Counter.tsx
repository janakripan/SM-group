import React, { useEffect, useState } from "react";

interface CounterProps {
  target: string | number; // allow string with suffix
  duration?: number;
}

const Counter: React.FC<CounterProps> = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  // Extract numeric part
  const numericTarget = typeof target === "string" ? parseFloat(target.replace(/[^0-9.]/g, "")) : target;
  // Extract suffix (anything non-numeric)
  const suffix = typeof target === "string" ? target.replace(/[0-9.]/g, "") : "";

  useEffect(() => {
    if (isNaN(numericTarget) || numericTarget <= 0) return;

    let start = 0;
    const increment = numericTarget / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [numericTarget, duration]);

  return <>{count}{suffix}</>;
};

export default Counter;
