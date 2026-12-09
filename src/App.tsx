import { BackgroundFX } from "./components/BackgroundFX";
import { CursorGlow } from "./components/CursorGlow";
import { ScrollProgress } from "./components/ScrollProgress";
import { About } from "./sections/About";
import { Achievements } from "./sections/Achievements";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Expertise } from "./sections/Expertise";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { Navbar } from "./sections/Navbar";
import { Projects } from "./sections/Projects";
import { TechMarquee } from "./sections/TechMarquee";

export default function App() {
  return (
    <>
      <ScrollProgress />
      <BackgroundFX />
      <CursorGlow />
      <Navbar />
      <main id="main" className="relative z-10" style={{ overflowX: "clip" }}>
        <Hero />
        <TechMarquee />
        <About />
        <Expertise />
        <Projects />
        <Journey />
        <Achievements />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
