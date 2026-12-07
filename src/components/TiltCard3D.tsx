import { useRef, useState, type PointerEvent, type ReactNode } from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Interactive 3D perspective tilt surface that reacts gently to mouse movement
 * on desktop while staying completely neutral during touch scrolling or reduced motion.
 */
export function TiltCard3D({ children, className = '', maxTilt = 5 }: TiltCard3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState('perspective(950px) rotateX(0deg) rotateY(0deg)');

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    const rotY = (relX * maxTilt * 2).toFixed(2);
    const rotX = (-relY * maxTilt * 2).toFixed(2);
    setTransform(`perspective(950px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`);
  };

  const handlePointerLeave = () => {
    setTransform('perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transform }}
      className={`card-3d-tilt ${className}`}
    >
      {children}
    </div>
  );
}
