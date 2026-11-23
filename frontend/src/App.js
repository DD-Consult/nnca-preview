import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Header, Hero, Pains, Capabilities, HowWeWork, Engagement, Sectors, Footer } from "@/components/Sections";
import { Faq, Contact } from "@/components/Contact";

function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null; };
  }, []);

  return (
    <div className="App font-body">
      <Header />
      <main>
        <Hero />
        <Pains />
        <Capabilities />
        <HowWeWork />
        <Engagement />
        <Sectors />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
