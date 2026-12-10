import React, { useEffect, useRef } from 'react';

export default function Card3D({
  children,
  className = '',
  glare = true,
  glowColor = 'rgba(255, 87, 34, 0.25)',
  intensity = 18,
  ...props
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(hover: none) or (prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotX = ((y - centerY) / centerY) * -intensity;
      const rotY = ((x - centerX) / centerX) * intensity;

      cardRef.current.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

      if (glare && glareRef.current) {
        const gx = ((x / rect.width) * 100).toFixed(1);
        const gy = ((y / rect.height) * 100).toFixed(1);
        glareRef.current.style.opacity = '0.25';
        glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.45) 0%, transparent 60%)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className={`relative select-none ${className}`}
      {...props}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-full w-full rounded-2xl border border-white/10 bg-[#0d0a33]/70 backdrop-blur-xl p-6 transition-[transform,border-color] duration-200 ease-out hover:border-[#ff5722]/50"
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: `0 20px 40px -15px rgba(0,0,0,0.7), 0 0 30px ${glowColor}`,
        }}
      >
        {/* Subtle Glare overlay on hover */}
        {glare && (
          <div
            ref={glareRef}
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 opacity-0"
          />
        )}

        <div className="relative z-10 h-full">
          {children}
        </div>
      </div>
    </div>
  );
}
