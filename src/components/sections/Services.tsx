"use client";

import { motion } from "framer-motion";

const services = [
  "Brand Strategy",
  "Web Design",
  "Web Development",
  "Motion & Interaction",
  "SEO & Performance",
];

export default function Services() {
  return (
    <section id="services" className="border-b border-border">
      <div className="section">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="font-display text-4xl md:text-5xl"
        >
          Services
        </motion.h2>
        <div className="mt-12 divide-y divide-border">
          {services.map((service, idx) => (
            <motion.article
              key={service}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.1 }}
              className="group grid gap-3 py-8 md:grid-cols-[80px_1fr]"
            >
              <p className="text-muted">0{idx + 1}</p>
              <div>
                <h3 className="text-2xl transition-all duration-300 group-hover:underline">{service}</h3>
                <p className="mt-3 max-w-2xl translate-y-2 text-muted opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Strategy-first execution tailored to product goals, storytelling, and conversion performance.
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
