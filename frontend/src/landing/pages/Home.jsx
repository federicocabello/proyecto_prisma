import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProblemsSection from "../components/ProblemsSection";
import DemoSection from "../components/DemoSection";
import HowWeWorkSection from "../components/HowWeWorkSection";
import AIBotDemo from "../components/AIBotDemo";
import PricingSection from "../components/PricingSection";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";
import FloatingSocials from "../components/FloatingSocials";

function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <Hero />
      <ProblemsSection />
      <DemoSection />
      <HowWeWorkSection />
      <AIBotDemo />
      <PricingSection />
      <FaqSection />
      <Footer />
      <FloatingSocials />
    </main>
  );
}

export default Home;
