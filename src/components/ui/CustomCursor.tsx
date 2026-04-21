"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringPosition = useRef({ x: 0, y: 0 });
  const mousePosition = useRef({ x: 0, y: 0 });
  const hovered = useRef(false);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      mousePosition.current = { x: event.clientX, y: event.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${event.clientX - 4}px, ${event.clientY - 4}px, 0)`;
      }
    };

    const onOver = (event: Event) => {
      const target = event.target as HTMLElement;
      hovered.current = !!target.closest("a, button, [data-cursor='hover']");
    };

    const tick = () => {
      ringPosition.current.x += (mousePosition.current.x - ringPosition.current.x) * 0.15;
      ringPosition.current.y += (mousePosition.current.y - ringPosition.current.y) * 0.15;

      if (ringRef.current) {
        const size = hovered.current ? 56 : 40;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.mixBlendMode = hovered.current ? "difference" : "normal";
        ringRef.current.style.transform = `translate3d(${ringPosition.current.x - size / 2}px, ${ringPosition.current.y - size / 2}px, 0)`;
      }
      requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    const id = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(id);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="pointer-events-none fixed z-[100] h-2 w-2 rounded-full bg-white" />
      <div
        ref={ringRef}
        className="pointer-events-none fixed z-[99] h-10 w-10 rounded-full border border-white/70 transition-[width,height,mix-blend-mode] duration-200"
      />
    </>
  );
}
