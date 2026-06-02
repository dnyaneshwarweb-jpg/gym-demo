import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Journey from "@/components/Journey";
import MenSection from "@/components/MenSection";
import WomenSection from "@/components/WomenSection";
import Equipment from "@/components/Equipment";
import Trainers from "@/components/Trainers";
import BMICalculator from "@/components/BMICalculator";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TransformationGallery from "@/components/TransformationGallery";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />

      <Hero />
      <TrustBar />

      <About />
      <Stats />

      <Programs />
      <Journey />

      <MenSection />
      <WomenSection />

      <Equipment />
      <Trainers />

      <BMICalculator />

      <Pricing />

      <Testimonials />
      < TransformationGallery />

      <FAQ />

      <CTA />

      <Contact />

      <Footer />

      <WhatsAppButton />
    </main>
  );
}