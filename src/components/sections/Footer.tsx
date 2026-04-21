import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-black py-20">
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 opacity-10">
        <Image src="/logo/ClavierLabs.png" alt="" width={900} height={220} className="h-auto w-[70vw] max-w-[900px]" aria-hidden />
      </div>
      <div className="section grid gap-10 py-0 md:grid-cols-4">
        <div>
          <Image src="/logo/ClavierLabs.png" alt="ClavierLabs logo" width={220} height={54} className="h-9 w-auto" />
          <p className="mt-3 text-sm text-muted">Crafting bold brands and digital experiences.</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm text-white/90">Navigation</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>About</li>
            <li>Services</li>
            <li>Work</li>
            <li>Process</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm text-white/90">Services</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>Brand Strategy</li>
            <li>Web Design</li>
            <li>Development</li>
            <li>Motion</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm text-white/90">Contact</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>hello@eleveight.studio</li>
            <li>Twitter/X</li>
            <li>LinkedIn</li>
            <li>Dribbble</li>
            <li>Instagram</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex w-full max-w-[1280px] flex-wrap items-center justify-between border-t border-border px-6 pt-6 text-xs text-muted md:px-10">
        <p>© {new Date().getFullYear()} eleveight. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" data-cursor="hover">
            X
          </a>
          <a href="#" data-cursor="hover">
            LinkedIn
          </a>
          <a href="#" data-cursor="hover">
            Dribbble
          </a>
          <a href="#" data-cursor="hover">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
