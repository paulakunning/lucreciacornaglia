import type { Metadata } from "next";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { About } from "./_components/About";
import { Contact } from "./_components/Contact";
import { Footer } from "./_components/Footer";
import { Hero } from "./_components/Hero";
import { Method } from "./_components/Method";
import { Sectors } from "./_components/Sectors";
import { Services } from "./_components/Services";
import photo from "@/assets/images/about-photo.jpg";

export const metadata: Metadata = {
  title: { absolute: "Sobre mí | Lucrecia Cornaglia, costos y rentabilidad" },
  description:
    "Contadora Pública. Acompaño a empresas y productores a analizar sus costos, precios y resultados para mejorar su gestión.",
};

export default function AboutPage() {
  return (
    <>
      <main>
        <Hero />
        <About photo={photo} />
        <Services />
        <Sectors />
        <Method />
        <Contact />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
