"use client";

import { useEffect, useRef } from "react";

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number;
  color: string;
}

const COLORS = ["#52B788", "#74C69D", "#90E0EF", "#B7E4C7"];
const ATTRACTION_RADIUS = 150;
const ATTRACTION_STRENGTH = 0.015;
const MAX_SPEED = 1.2;

export default function FireflyParticles({ count = 55 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let flies: Firefly[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.clientWidth : window.innerWidth;
      canvas.height = parent ? parent.clientHeight : window.innerHeight;
    };

    const init = () => {
      flies = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        alpha: Math.random(),
        alphaDir: Math.random() > 0.5 ? 0.005 : -0.005,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      flies.forEach((f) => {
        // Mouse attraction
        const dx = mouseRef.current.x - f.x;
        const dy = mouseRef.current.y - f.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < ATTRACTION_RADIUS && dist > 0) {
          const force = (1 - dist / ATTRACTION_RADIUS) * ATTRACTION_STRENGTH;
          f.vx += (dx / dist) * force;
          f.vy += (dy / dist) * force;
        }

        // Damping
        f.vx *= 0.99;
        f.vy *= 0.99;

        // Clamp velocity to max speed
        const speed = Math.sqrt(f.vx * f.vx + f.vy * f.vy);
        if (speed > MAX_SPEED) {
          f.vx = (f.vx / speed) * MAX_SPEED;
          f.vy = (f.vy / speed) * MAX_SPEED;
        }

        f.x += f.vx;
        f.y += f.vy;
        f.alpha += f.alphaDir;

        if (f.alpha <= 0.05 || f.alpha >= 0.9) f.alphaDir *= -1;
        if (f.x < 0) f.x = canvas.width;
        if (f.x > canvas.width) f.x = 0;
        if (f.y < 0) f.y = canvas.height;
        if (f.y > canvas.height) f.y = 0;

        // glow
        const grd = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 4);
        const alphaHex = Math.max(0, Math.min(255, Math.round(f.alpha * 255))).toString(16).padStart(2, "0");
        grd.addColorStop(0, f.color + alphaHex);
        grd.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // core dot
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = f.color + "ee";
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    window.addEventListener("resize", () => { resize(); init(); });
    window.addEventListener("mousemove", onMouseMove);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", () => { resize(); init(); });
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
}
