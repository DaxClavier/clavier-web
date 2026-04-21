"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const steps = [
  { title: "Discovery", description: "We align on goals, audience, and opportunities." },
  { title: "Strategy", description: "A focused roadmap connects brand narrative and product priorities." },
  { title: "Design", description: "High-fidelity visual systems and interaction patterns take shape." },
  { title: "Development", description: "We build robust, scalable experiences optimized for performance." },
  { title: "Launch", description: "Final QA, analytics setup, and post-launch iteration support." },
];

export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="border-b border-border">
      <div className="section">
        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="font-display text-4xl md:text-5xl">
          Process
        </motion.h2>
        <div className="mt-10 space-y-4">
          {steps.map((step, idx) => (
            <button
              key={step.title}
              className={`w-full rounded-xl border p-6 text-left transition-all ${active === idx ? "border-white bg-white/5" : "border-border bg-surface"}`}
              onClick={() => setActive(idx)}
              data-cursor="hover"
            >
              <div className="flex items-center gap-4">
                <span className="text-muted">0{idx + 1}</span>
                <h3 className="text-2xl">{step.title}</h3>
              </div>
              <p className="mt-4 max-w-2xl text-white/70">{step.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
