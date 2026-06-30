import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import Journey from "@/components/Journey";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Journey />
        <section className="relative z-[3] bg-white py-12 text-center">
          <Reveal>
            <h2 className="text-[clamp(1.4rem,2vw,2rem)] font-semibold">
              Click above picture for more stories and gallery images
            </h2>
          </Reveal>
        </section>
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
