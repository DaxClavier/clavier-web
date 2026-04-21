"use client";

import { ReactNode, useRef } from "react";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function MagneticButton({ children, className }: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMove = (event: MouseEvent<HTMLButtonElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    const distance = Math.hypot(x, y);
    const maxDistance = 80;
    if (distance < maxDistance) {
      element.style.transform = `translate3d(${x * 0.2}px, ${y * 0.2}px, 0)`;
    } else {
      element.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn(
        "rounded-full border border-white px-6 py-3 text-sm font-semibold transition-transform duration-200",
        className,
      )}
      data-cursor="hover"
    >
      {children}
    </button>
  );
}
