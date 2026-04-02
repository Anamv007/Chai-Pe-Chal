import CinematicNavbar from "./components/CinematicNavbar";
import CinematicHero from "./components/CinematicHero";
import ProblemScene from "./components/ProblemScene";
import ProductReveal from "./components/ProductReveal";
import FeaturesStory from "./components/FeaturesStory";
import TrustSection from "./components/TrustSection";
import ConversionCTA from "./components/ConversionCTA";
import CinematicFooter from "./components/CinematicFooter";
import CinematicScrollTop from "./components/CinematicScrollTop";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950">
      {/* Navigation */}
      <CinematicNavbar />
      
      {/* Cinematic Story Flow */}
      <div className="relative">
        {/* Scene 1: Hook - Bold Cinematic Hero */}
        <CinematicHero />
        
        {/* Scene 2: Problem - Relatability */}
        <ProblemScene />
        
        {/* Scene 3: Introduction - Product Reveal */}
        <ProductReveal />
        
        {/* Scene 4: Features - Story Mode */}
        <FeaturesStory />
        
        {/* Scene 5: Trust - Testimonials */}
        <TrustSection />
        
        {/* Scene 6: Conversion - CTA */}
        <ConversionCTA />
      </div>
      
      {/* Footer */}
      <CinematicFooter />
      
      {/* Scroll to Top */}
      <CinematicScrollTop />
    </main>
  );
}
