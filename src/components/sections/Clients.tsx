"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const MarqueeText = dynamic(() => import("@/components/ui/MarqueeText"), { ssr: false });
const clients = ["Stripe", "Linear", "Vercel", "Figma", "Arc", "Notion"];

export default function Clients() {
  return (
    <section className="border-b border-border py-16">
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mb-8 px-6 md:px-10">
        <h2 className="font-display text-4xl">Clients & Partners</h2>
      </motion.div>
      <MarqueeText items={clients} />
      <MarqueeText items={clients} reverse />
    </section>
  );
}
