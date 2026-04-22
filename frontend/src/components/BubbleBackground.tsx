import { useMemo } from 'react';

interface Bubble {
  id: number;
  size: number;
  left: number;
  delay: number;
  duration: number;
}

export default function BubbleBackground({ count = 18 }: { count?: number }) {
  const bubbles = useMemo<Bubble[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        size: Math.random() * 24 + 6,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: Math.random() * 10 + 8,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            bottom: '-10%',
            background: 'radial-gradient(circle at 30% 30%, rgba(0,229,255,0.25), rgba(0,229,255,0.04))',
            border: '1px solid rgba(0,229,255,0.18)',
            animation: `bubble-rise ${b.duration}s ${b.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  );
}
