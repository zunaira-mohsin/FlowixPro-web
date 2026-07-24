import { useEffect, useState } from "react";

interface CountUpProps {
  start?: number;
  end: number;
  duration?: number; // ms
  suffix?: string;
  className?: string;
}

export function CountUp({ start = 0, end, duration = 2000, suffix = "", className = "" }: CountUpProps) {
  const [value, setValue] = useState(start);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = timestamp - startTimestamp;
      const progressRatio = Math.min(progress / duration, 1);
      const current = Math.floor(start + (end - start) * progressRatio);
      setValue(current);
      if (progress < duration) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
    // Cleanup on unmount
    return () => {
      // No need to cancel requestAnimationFrame because it will stop after duration
    };
  }, [start, end, duration]);

  return <span className={className}>{value.toLocaleString()} {suffix}</span>;
}
