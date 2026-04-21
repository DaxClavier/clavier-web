"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

const tabs = ["All", "Branding", "Web", "Motion"] as const;
type Tab = (typeof tabs)[number];

const projects = [
  { name: "Luminary Rebrand", category: "Branding", year: "2025", image: "https://picsum.photos/800/600?random=1" },
  { name: "Vertex Platform", category: "Web", year: "2024", image: "https://picsum.photos/800/600?random=2" },
  { name: "Nova Commerce", category: "Web", year: "2024", image: "https://picsum.photos/800/600?random=3" },
  { name: "Drift App", category: "Motion", year: "2025", image: "https://picsum.photos/800/600?random=4" },
];

export default function Work() {
  const [active, setActive] = useState<Tab>("All");
  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.category === active)),
    [active],
  );

  return (
    <section id="work" className="border-b border-border">
      <div className="section">
        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="font-display text-4xl md:text-5xl">
          Selected Work
        </motion.h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`rounded-full border px-4 py-2 text-sm ${active === tab ? "border-white bg-white text-black" : "border-border text-white/80"}`}
              data-cursor="hover"
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-black/0 p-6 opacity-0 transition-all duration-300 group-hover:bg-black/50 group-hover:opacity-100">
                  <span className="text-sm">View Project &rarr;</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-6">
                <div>
                  <h3 className="text-xl">{project.name}</h3>
                  <p className="mt-1 text-sm text-muted">{project.category}</p>
                </div>
                <span className="text-sm text-muted">{project.year}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
