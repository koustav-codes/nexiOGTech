import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-primary">
      <Hero />
      <Marquee baseVelocity={-2}>DIGITAL EXCELLENCE REIMAGINED</Marquee>
      <Services />
      <Marquee baseVelocity={1.5}>WEB DEVELOPMENT • AI SOLUTIONS • 3D EXPERIENCES</Marquee>
      <Process />
      <Projects />
      <Stats />
      <Footer />
    </main>
  );
}
