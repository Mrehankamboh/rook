import { About } from "@/components/about/About";
import { Art } from "@/components/art/Art";
import { Contact } from "@/components/contact/Contact";
import { Experience } from "@/components/experience/Experience";
import { Footer } from "@/components/footer/Footer";
import { Hero } from "@/components/hero/Hero";
import { PageRefresh } from "@/components/motion/PageRefresh";
import { Nav } from "@/components/nav/Nav";
import { Projects } from "@/components/projects/Projects";
import { Services } from "@/components/services/Services";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <PageRefresh />
      <Nav />
      <main id="content">
        <Hero />
        <Services />
        <About />
        <Projects />
        <Experience />
        <Art />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
