import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Clients from "@/components/sections/Clients";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-background text-white">
        <Hero />
        <About />
        <Services />
        <Work />
        <Process />
        <Clients />
      </main>
      <Footer />
    </>
  );
}
