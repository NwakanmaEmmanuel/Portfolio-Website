import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import CommandPalette from "./components/CommandPalette";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Marquee from "./components/Marquee";
import Navbar from "./components/NavBar";
import Preloader from "./components/Preloader";
import Process from "./components/Process";
import Projects from "./components/Projects";
import ScrollTop from "./components/ScrollTop";
import Toolkit from "./components/Toolkit";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const finishLoading = useCallback(() => setLoading(false), []);

  // ⌘K / Ctrl+K opens the quick nav
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {loading && <Preloader onDone={finishLoading} />}
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Highlights />
        <Toolkit />
        <Process />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <ScrollTop />
    </>
  );
}
