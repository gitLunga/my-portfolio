import React, { useEffect, useRef } from "react";
import { useMotion } from "../site/motion";

const LINK = 130;
const REACH = 190;

/** A quiet network of points behind the hero that leans towards the pointer. */
export default function Constellation() {
  const canvasRef = useRef(null);
  const moving = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window.IntersectionObserver !== "function") return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dots = [];
    let frame = 0;
    let visible = true;
    const pointer = { x: -1e4, y: -1e4 };

    const seed = () => {
      const count = Math.min(80, Math.round((width * height) / 14000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.7,
      }));
    };

    const line = (a, b, alpha) => {
      ctx.strokeStyle = `rgba(150, 180, 255, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i += 1) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j += 1) {
          const d = Math.hypot(a.x - dots[j].x, a.y - dots[j].y);
          if (d < LINK) line(a, dots[j], 0.2 * (1 - d / LINK));
        }
        const near = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (near < REACH) line(a, pointer, 0.55 * (1 - near / REACH));
        ctx.fillStyle = "rgba(190, 208, 255, 0.75)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > width) d.vx *= -1;
        if (d.y < 0 || d.y > height) d.vy *= -1;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (moving && visible) frame = requestAnimationFrame(tick);
      else draw();
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      seed();
      start();
    };

    const onPointer = (event) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });

    resize();
    watcher.observe(canvas);
    window.addEventListener("resize", resize);
    if (moving) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [moving]);

  return <canvas ref={canvasRef} className="constellation" aria-hidden="true" />;
}
