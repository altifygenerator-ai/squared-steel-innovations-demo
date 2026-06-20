import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BuildingTypes from "@/components/BuildingTypes";
import PhotoStatement from "@/components/PhotoStatement";
import UseCases from "@/components/UseCases";
import Gallery from "@/components/Gallery";
import PhotoBand from "@/components/PhotoBand";
import ServiceArea from "@/components/ServiceArea";
import Process from "@/components/Process";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <BuildingTypes />
        <PhotoStatement />
        <UseCases />
        <Gallery />
        <PhotoBand />
        <ServiceArea />
        <Process />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}