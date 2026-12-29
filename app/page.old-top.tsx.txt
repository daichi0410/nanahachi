import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Service from "@/components/sections/Service";
import Process from "@/components/sections/Process";
import Message from "@/components/sections/Message";
import Gallery from "@/components/sections/Gallery";
import Company from "@/components/sections/Company";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Service />
        <Process />
        <Message />
        <Gallery />
        <Company />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
