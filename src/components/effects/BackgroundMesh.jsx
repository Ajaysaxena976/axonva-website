import React from 'react';

export default function BackgroundMesh() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Background dark color */}
      <div className="absolute inset-0 bg-[#060517]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-mesh-grid opacity-60" />

      {/* Floating Orange/Red Glow (Top Left / Center) */}
      <div
        className="animate-mesh-1 absolute top-[-10%] left-[10%] w-[380px] h-[380px] md:w-[500px] md:h-[500px] rounded-full blur-[90px] md:blur-[140px] opacity-25"
        style={{
          background: 'radial-gradient(circle, #ff5722 0%, #d40d0d 60%, transparent 80%)',
        }}
      />

      {/* Floating Cosmic Blue/Indigo Glow (Top Right) */}
      <div
        className="animate-mesh-2 absolute top-[5%] right-[5%] w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full blur-[95px] md:blur-[150px] opacity-25"
        style={{
          background: 'radial-gradient(circle, #2563eb 0%, #7c3aed 60%, transparent 80%)',
        }}
      />

      {/* Warm Golden Flare (Bottom Center) */}
      <div
        className="animate-mesh-3 hidden sm:block absolute bottom-[-15%] left-[30%] w-[520px] h-[520px] md:w-[600px] md:h-[600px] rounded-full blur-[110px] md:blur-[160px] opacity-20"
        style={{
          background: 'radial-gradient(circle, #ffa21f 0%, #ff3b1d 50%, transparent 75%)',
        }}
      />

      {/* Subtle vignette border */}
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(6,5,23,0.9)]" />
    </div>
  );
}
