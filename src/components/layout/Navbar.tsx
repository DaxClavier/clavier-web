"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import MagneticButton from "@/components/ui/MagneticButton";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav
        className={`mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between rounded-2xl border px-5 md:px-7 transition-all duration-300 ${
          scrolled ? "border-white/15 bg-black/55 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl" : "border-transparent bg-black/20"
        }`}
      >
        <a href="#hero" className="inline-flex items-center" data-cursor="hover" aria-label="ClavierLabs home">
          <Image src="/logo/ClavierLabs.png" alt="ClavierLabs logo" width={220} height={54} priority className="h-8 w-auto md:h-9" />
        </a>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              data-cursor="hover"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="hidden md:block">
          <MagneticButton className="border-white/25 bg-white text-black">Start a project</MagneticButton>
        </div>
        <button
          className="rounded-full border border-white/15 bg-white/[0.03] p-2.5 md:hidden"
          onClick={() => setOpen((p) => !p)}
          data-cursor="hover"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-3 w-full max-w-[1280px] rounded-2xl border border-white/15 bg-black/80 px-5 pb-6 pt-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-transparent px-3 py-2 text-sm text-white/80 transition-colors hover:border-white/15 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <MagneticButton className="mt-2 border-white/20 bg-white text-black">Start a project</MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
