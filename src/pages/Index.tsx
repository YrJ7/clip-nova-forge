import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FeaturesSection from "@/components/FeaturesSection";
import CreatorShowcase from "@/components/CreatorShowcase";
import BrandsSection from "@/components/BrandsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <BrandsSection />
        <HowItWorksSection />
        <FeaturesSection />
        <CreatorShowcase />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
