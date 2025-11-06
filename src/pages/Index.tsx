import Hero from "@/components/Hero";
import PainPoint from "@/components/PainPoint";
import Solution from "@/components/Solution";
import Pillars from "@/components/Pillars";
import Author from "@/components/Author";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <PainPoint />
      <Solution />
      <Pillars />
      <Author />
      <CTA />
      <Footer />
    </main>
  );
};

export default Index;
