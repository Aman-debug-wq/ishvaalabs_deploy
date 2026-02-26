import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AIBackground from "@/components/AIBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <AIBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Services />
        <About />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
