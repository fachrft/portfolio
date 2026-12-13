import SmoothScroll from "./components/SmoothScroll";
import Preloader from "./components/Preloader";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";

export default function Page() {
  return (
    <>
      <Preloader />
      <SmoothScroll>
        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Contact />
        </main>
      </SmoothScroll>
    </>
  );
}
