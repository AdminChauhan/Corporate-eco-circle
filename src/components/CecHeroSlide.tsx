"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vx: number;
  vy: number;
  side: "left" | "right";
  exploded: boolean;
  trail: { x: number; y: number }[];
}

interface Petal {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  opacity: number;
}

const COLORS = ["#FFE45E", "#F5C542", "#FF9A4D", "#FFD166", "#FFF3B0"];

export default function CecHeroSlide() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];
    const petals: Petal[] = [];

    for (let i = 0; i < 42; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: 0.55 + Math.random() * 1.1,
        vx: (Math.random() - 0.5) * 0.7,
        size: 5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.05,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        opacity: 0.65 + Math.random() * 0.35,
      });
    }

    const spawnRocket = (side: "left" | "right") => {
      const startX = side === "left" ? width * 0.08 : width * 0.92;
      const targetX = side === "left" ? width * 0.16 : width * 0.84;
      const targetY = height * (0.24 + Math.random() * 0.12);
      const startY = height * 0.9;
      const speedY = -(6.2 + Math.random() * 1.8);
      const frames = Math.abs((targetY - startY) / speedY);
      const speedX = (targetX - startX) / frames;

      rockets.push({
        x: startX,
        y: startY,
        targetY,
        vx: speedX,
        vy: speedY,
        side,
        exploded: false,
        trail: [],
      });
    };

    const explode = (x: number, y: number) => {
      const count = 56;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.6 + Math.random() * 4.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.013,
          size: 1.8 + Math.random() * 2.1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          trail: [],
        });
      }
    };

    spawnRocket("left");
    setTimeout(() => spawnRocket("right"), 450);

    const rocketInterval = setInterval(() => {
      spawnRocket("left");
      setTimeout(() => spawnRocket("right"), 500);
    }, 2600);

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 16) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;

        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let t = 1; t < r.trail.length; t++) {
            ctx.lineTo(r.trail[t].x, r.trail[t].y);
          }
          const grad = ctx.createLinearGradient(
            r.trail[0].x,
            r.trail[0].y,
            r.x,
            r.y
          );
          grad.addColorStop(0, "rgba(255, 154, 77, 0)");
          grad.addColorStop(1, "rgba(255, 228, 94, 0.98)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 3;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#FFF3B0";
        ctx.fill();

        if (r.y <= r.targetY) {
          explode(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 7) p.trail.shift();

        p.vx *= 0.97;
        p.vy *= 0.97;
        p.vy += 0.045;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.72;
          ctx.lineWidth = p.size;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      for (const pt of petals) {
        pt.y += pt.vy;
        pt.x += pt.vx + Math.sin(pt.y * 0.02) * 0.4;
        pt.rotation += pt.vRot;

        if (pt.y > height + 18) {
          pt.y = -18;
          pt.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rotation);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = pt.opacity;
        ctx.fillRect(-pt.size / 2, -pt.size / 3, pt.size, pt.size * 0.65);
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(rocketInterval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const arches = [0, 1, 2, 3, 4, 5];

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0F0F0F] px-6 py-28 text-white sm:px-10 md:px-16"
    >
      <style jsx>{`
        @keyframes cecSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes cecPulseGlow {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.24;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.14);
            opacity: 0.36;
          }
        }
        @keyframes toranSway {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(0.6deg);
          }
        }
        .cec-orbit {
          animation: cecSpin 16s linear infinite;
        }
        .cec-glow {
          animation: cecPulseGlow 4.5s ease-in-out infinite;
        }
        .toran-sway {
          transform-origin: top center;
          animation: toranSway 4s ease-in-out infinite;
        }
      `}</style>

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      <div className="toran-sway pointer-events-none absolute left-0 right-0 top-0 z-20 flex w-full">
        {arches.map((arch) => (
          <div key={arch} className="relative h-28 flex-1 overflow-visible md:h-32">
            <svg
              viewBox="0 0 300 110"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((idx) => {
                const t = idx / 10;
                const cx = t * 300;
                const cy = 14 + Math.sin(t * Math.PI) * 38;
                const isOrange = idx % 2 === 0;
                return (
                  <g key={idx}>
                    {(idx === 2 || idx === 5 || idx === 8) && (
                      <ellipse
                        cx={cx}
                        cy={cy + 22}
                        rx="7"
                        ry="20"
                        fill="#1F7A3E"
                        transform={`rotate(${idx === 2 ? 15 : idx === 8 ? -15 : 0} ${cx} ${cy + 22})`}
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={idx % 5 === 0 ? 12 : 10.5}
                      fill={isOrange ? "#FF7B00" : "#FFB703"}
                    />
                    <circle
                      cx={cx - 2}
                      cy={cy - 2}
                      r="5.5"
                      fill={isOrange ? "#FFA94D" : "#FFE45E"}
                      opacity="0.72"
                    />
                    {idx === 5 && (
                      <g>
                        <circle cx={cx} cy={cy + 18} r="6.5" fill="#FF7B00" />
                        <circle cx={cx} cy={cy + 29} r="6" fill="#FFB703" />
                        <circle cx={cx} cy={cy + 40} r="5.5" fill="#FF7B00" />
                        <circle cx={cx} cy={cy + 50} r="4.5" fill="#FFE45E" />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        ))}
      </div>

      <div className="cec-glow pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] rounded-full bg-[#F5C542] blur-[115px] md:h-[34rem] md:w-[34rem]" />

      <div className="relative z-20 mt-10 grid w-full max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-3 md:gap-10">
        <div className="text-center md:text-right">
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Corporate <br className="hidden md:block" />
            Eco <span className="text-[#F5C542]">Circle.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-300 md:text-lg">
            Clean systems &amp; purpose-driven growth from day one.
          </p>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative flex h-60 w-60 items-center justify-center md:h-72 md:w-72 lg:h-80 lg:w-80">
            <div className="cec-orbit absolute inset-0 rounded-full border-2 border-[#F5C542]/60 shadow-[0_0_35px_rgba(245,197,66,0.24)]">
              <span className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-[#FFE45E] shadow-[0_0_22px_#FFE45E]" />
              <span className="absolute bottom-8 left-3 h-5 w-5 rounded-full bg-[#FF9A4D] shadow-[0_0_18px_#FF9A4D]" />
              <span className="absolute bottom-8 right-3 h-5 w-5 rounded-full bg-[#F5C542] shadow-[0_0_18px_#F5C542]" />
            </div>

            <img
              src="/cec-logo.svg"
              alt="CEC"
              className="relative h-44 w-44 rounded-full object-contain drop-shadow-[0_0_38px_rgba(255,212,82,0.6)] md:h-52 md:w-52 lg:h-56 lg:w-56"
            />
          </div>
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Eco Circle <br className="hidden md:block" />
            <span className="text-[#F5C542]">Intelligence.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-300 md:text-lg">
            Built for clarity, speed &amp; scale.
          </p>
        </div>
      </div>
    </section>
  );
}
