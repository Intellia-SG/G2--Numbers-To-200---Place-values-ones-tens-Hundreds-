// src/components/shared/FloatingNumbers.jsx
import React, { useMemo } from 'react';
import './FloatingNumbers.css';

const SYMBOLS = ['100', '10', '1', '147', '200', '125', '168', '199', '105', '180', '135', '🟨', '🟪', '🟦', '⭐'];

export default function FloatingNumbers() {
  const particles = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      symbol: SYMBOLS[i % SYMBOLS.length],
      left: `${(i * 5.8 + 2) % 94}%`,
      top: `${(i * 7.3 + 4) % 90}%`,
      duration: `${14 + (i % 7) * 3}s`,
      delay: `${(i * 0.8) % 6}s`,
      size: `${0.9 + (i % 4) * 0.3}rem`,
      opacity: 0.08 + (i % 3) * 0.04,
    }));
  }, []);

  return (
    <div className="floating-symbols-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="floating-symbol"
          style={{
            left: p.left,
            top: p.top,
            fontSize: p.size,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}
