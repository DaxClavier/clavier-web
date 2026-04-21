"use client";

import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const lines = ["We craft digital experiences", "that elevate brands"];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-border" id="hero">
      <div className="grain" />
      <div className="section relative pt-32">
        <span className="mb-8 inline-block rounded-full border border-border bg-surface px-4 py-2 text-xs text-white/80">
          Available for work 2025
        </span>
        <h1 className="max-w-5xl font-display text-5xl font-semibold leading-tight md:text-7xl">
          {lines.map((line, index) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-8 max-w-2xl text-lg text-muted"
        >
          We are a creative studio blending strategy, design, and code to build bold brands and high-performing digital products.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <MagneticButton className="border-white bg-white text-black">Start a project</MagneticButton>
          <MagneticButton className="border-border text-white">View work</MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
