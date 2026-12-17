import { useRef, useState } from 'react';

/**
 * Interactive 3D perspective tilt wrapper with subtle crimson-coral glare
 * and automatic mobile/reduced-motion safety.
 */
export default function TiltCard3D({
  children,
  className = '',
  maxTilt = 7,
  glare = true,
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    if (window.innerWidth < 768) return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const handleMouseMove = (e) => {
    if (!canTilt()) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlarePos({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative preserve-3d will-change-transform ${className}`}
    >
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(244, 63, 101, 0.16), rgba(255, 130, 144, 0.05) 35%, transparent 62%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
