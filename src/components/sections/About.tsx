"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useMotionValue(0);
  const smooth = useSpring(count, { stiffness: 40, damping: 20 });
  const rounded = useTransform(smooth, (latest) => Math.round(latest));

  useEffect(() => {
    if (inView) count.set(value);
  }, [inView, count, value]);

  return (
    <div ref={ref}>
      <motion.p className="text-4xl font-semibold">{rounded}</motion.p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="section grid gap-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
          <h2 className="font-display text-4xl md:text-5xl">Creative depth with technical precision.</h2>
          <div className="mt-6 space-y-4 text-white/80">
            <p>Eleveight partners with ambitious teams to craft identities and digital products that feel unforgettable.</p>
            <p>From strategic brand systems to performant web experiences, we focus on clarity, speed, and measurable outcomes.</p>
            <p>Every launch is built to scale visually, technically, and commercially.</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-8 rounded-2xl border border-border bg-surface p-8"
        >
          <div className="grid grid-cols-2 gap-8">
            <Counter value={50} label="Projects Delivered" />
            <Counter value={8} label="Years Experience" />
            <Counter value={30} label="Global Clients" />
            <Counter value={97} label="Satisfaction Rate" />
          </div>
          <div className="relative h-56 overflow-hidden rounded-xl border border-border">
            <div className="absolute -left-6 top-6 h-28 w-28 rounded-full border border-white/40" />
            <div className="absolute right-4 top-4 h-32 w-20 rotate-12 rounded-lg bg-white/10" />
            <div className="absolute bottom-4 left-20 h-16 w-36 rounded-full border border-white/20" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
