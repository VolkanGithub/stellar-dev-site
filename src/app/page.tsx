import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a]">
      <Navbar /> 
      <Hero />
      <About /> 
      <Projects />
      <Contact />
      <BackToTop />
    </main>
  );
}