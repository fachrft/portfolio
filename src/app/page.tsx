import SmoothScroll from "./components/SmoothScroll";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollSpider from "./components/ScrollSpider";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Education from "./pages/Education";
import Contact from "./pages/Contact";

export default function Page() {
  return (
    <>
      <Preloader />
      <Cursor />
      <ScrollSpider />
      <SmoothScroll>
        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
      </SmoothScroll>
    </>
  );
}
