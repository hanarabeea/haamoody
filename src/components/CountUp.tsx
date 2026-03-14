import { useEffect, useState } from 'react';

interface CountUpProps {
  end: number;
  duration: number;
  decimals?: number;
}

export default function CountUp({ end, duration, decimals = 0 }: CountUpProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      const currentValue = progress * end;
      if (decimals > 0) {
        setCount(parseFloat(currentValue.toFixed(decimals)));
      } else {
        setCount(Math.floor(currentValue));
      }

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, decimals]);

  return <>{count.toLocaleString()}</>;
}
