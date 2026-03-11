import FluidBackground from "@/components/FluidBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import HumanAISection from "@/components/HumanAISection";
import WorkflowSection from "@/components/WorkflowSection";
import PlaygroundSection from "@/components/PlaygroundSection";
import ToolsSection from "@/components/ToolsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden">
      <FluidBackground />
      <Navbar />
      <HeroSection />
      <PhilosophySection />
      <CaseStudiesSection />
      <HumanAISection />
      <WorkflowSection />
      <PlaygroundSection />
      <ToolsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
};

export default Index;
