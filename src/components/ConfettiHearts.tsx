"use client";

import React, { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

interface ConfettiHeartsProps {
  triggerExplosion?: boolean;
  continuous?: boolean;
}

export default function ConfettiHearts({
  triggerExplosion = false,
  continuous = false,
}: ConfettiHeartsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Big initial 360-degree fireworks burst of heart-shaped confetti
  useEffect(() => {
    if (!triggerExplosion) return;

    const count = 200;
    const heartShape = confetti.shapeFromPath({
      path: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
    });

    const defaults = {
      origin: { y: 0.65 },
      spread: 360,
      ticks: 300,
      gravity: 0.7,
      decay: 0.94,
      startVelocity: 38,
      shapes: [heartShape, "circle" as confetti.Shape],
      colors: ["#ff4d6d", "#ff758f", "#ffb3c1", "#fff0f3", "#fbbf24", "#e11d48", "#f43f5e"],
    };

    function shoot() {
      // Main central heart burst
      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.4),
        scalar: 1.2,
      });

      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.3),
        scalar: 0.8,
        origin: { x: 0.3, y: 0.6 },
      });

      confetti({
        ...defaults,
        particleCount: Math.floor(count * 0.3),
        scalar: 0.8,
        origin: { x: 0.7, y: 0.6 },
      });
    }

    shoot();
    const t1 = setTimeout(shoot, 400);
    const t2 = setTimeout(shoot, 900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [triggerExplosion]);

  // Continuous celebratory rain of hearts and sparkles on the celebration page
  useEffect(() => {
    if (!continuous) return;

    const interval = setInterval(() => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#ff4d6d", "#ff758f", "#fbbf24", "#fda4af", "#fff"],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#ff4d6d", "#ff758f", "#fbbf24", "#fda4af", "#fff"],
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [continuous]);

  // Custom HTML5 floating heart particles canvas
  useEffect(() => {
    if (!continuous) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle pool
    const particles: {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      rotation: number;
      rotSpeed: number;
      opacity: number;
      color: string;
      wobble: number;
    }[] = [];

    const colors = ["#ff4d6d", "#f43f5e", "#fda4af", "#fbbf24", "#fff1f2"];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 16 + 8,
        speedY: Math.random() * 1.5 + 0.8,
        speedX: (Math.random() - 0.5) * 0.8,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        opacity: Math.random() * 0.6 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        wobble: Math.random() * Math.PI * 2,
      });
    }

    const drawHeart = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      opacity: number,
      rotation: number
    ) => {
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.scale(size / 24, size / 24);
      context.globalAlpha = opacity;
      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = 10;

      context.beginPath();
      context.moveTo(0, 4);
      context.bezierCurveTo(0, 0, -6, -6, -12, -6);
      context.bezierCurveTo(-20, -6, -20, 4, -20, 4);
      context.bezierCurveTo(-20, 12, -12, 18, 0, 24);
      context.bezierCurveTo(12, 18, 20, 12, 20, 4);
      context.bezierCurveTo(20, 4, 20, -6, 12, -6);
      context.bezierCurveTo(6, -6, 0, 0, 0, 4);
      context.fill();

      context.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.wobble += 0.03;
        p.x += Math.sin(p.wobble) * 0.7 + p.speedX;
        p.rotation += p.rotSpeed;

        if (p.y > height + 30) {
          p.y = -30;
          p.x = Math.random() * width;
        }

        drawHeart(ctx, p.x, p.y, p.size, p.color, p.opacity, p.rotation);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [continuous]);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {continuous && <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />}
    </div>
  );
}
