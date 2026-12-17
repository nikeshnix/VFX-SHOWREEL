import React, { useEffect, useRef } from "react";

export function VFXHeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Particle / Houdini Simulation Node structure
    const particleCount = 75;
    const particles: {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      radius: number;
      color: string;
      alpha: number;
    }[] = [];

    const colors = ["#D4AF37", "#FFDF73", "#E5C158", "#FFFFFF", "#8C7823"];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * 300 - 150,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.6 - 0.2, // upward smoke drift
        vz: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.7 + 0.3,
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX - window.innerWidth / 2) * 0.05;
      targetMouseY = (e.clientY - window.innerHeight / 2) * 0.05;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Deep cinematic radial gradient background
      const maxDim = Math.max(width, height);
      if (maxDim > 0) {
        const bgGrad = ctx.createRadialGradient(
          width / 2 + mouseX,
          height / 2 + mouseY,
          20,
          width / 2,
          height / 2,
          maxDim * 0.8
        );
        bgGrad.addColorStop(0, "#14120F");
        bgGrad.addColorStop(0.5, "#0A0A0A");
        bgGrad.addColorStop(1, "#020202");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw subtle Houdini-style procedural wireframe grid plane at bottom
      ctx.save();
      ctx.strokeStyle = "rgba(212, 175, 55, 0.08)";
      ctx.lineWidth = 1;
      const horizonY = height * 0.75;
      const gridSpacing = 40;
      
      for (let x = -width; x < width * 2; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(width / 2 + (x - width / 2) * 0.5 + mouseX * 0.2, horizonY);
        ctx.lineTo(x + mouseX * 0.5, height);
        ctx.stroke();
      }

      for (let y = horizonY; y < height; y += 25) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Update and render 3D particles & connecting wireframe nodes
      const centerX = width / 2 + mouseX;
      const centerY = height / 2 + mouseY;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Wrap around bounds & keep z within safe positive perspective range
        if (p.y < -height * 0.8) p.y = height * 0.8;
        if (p.x < -width) p.x = width;
        if (p.x > width * 2) p.x = 0;
        if (p.z < -200) p.z = 200;
        if (p.z > 250) p.z = -200;

        // Perspective projection
        const fov = 350;
        const scale = fov / (fov + p.z);
        const px = centerX + p.x * scale;
        const py = centerY + p.y * scale;

        const safeRadius = Math.max(0, p.radius * scale);

        if (px >= 0 && px <= width && py >= 0 && py <= height && safeRadius > 0) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * scale));
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, safeRadius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Connect nearby particles with subtle golden wireframe web lines
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const scale2 = fov / (fov + p2.z);
            const px2 = centerX + p2.x * scale2;
            const py2 = centerY + p2.y * scale2;
            const dist = Math.hypot(px - px2, py - py2);

            if (dist < 90) {
              ctx.save();
              ctx.strokeStyle = "rgba(212, 175, 55, 0.12)";
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(px2, py2);
              ctx.stroke();
              ctx.restore();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#0A0A0A]">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Cinematic multi-stop gradient scrim overlay ensuring 100% typography legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-vfx-dark via-vfx-dark/60 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.12),transparent_70%)] pointer-events-none" />
    </div>
  );
}
