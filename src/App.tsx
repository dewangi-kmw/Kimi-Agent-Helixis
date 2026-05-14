import React, { useEffect } from 'react';
import NavigationBar from './components/NavigationBar';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import OpportunitySection from './sections/OpportunitySection';
import ServicesSection from './sections/ServicesSection';
import PlatformSection from './sections/PlatformSection';
import SolutionsSection from './sections/SolutionsSection';
import IndustriesSection from './sections/IndustriesSection';
import StatsSection from './sections/StatsSection';
import UseCasesSection from './sections/UseCasesSection';
import TestimonialsSection from './sections/TestimonialsSection';
import ContactSection from './sections/ContactSection';
import IOTPlatformSection from './sections/IOTPlatformSection';
import OurERPSection from './sections/OurERPSection';

const App: React.FC = () => {
  useEffect(() => {
    // Initialize smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  return (
    <div className="bg-helixis-bg-primary min-h-screen text-helixis-text-primary">
      <NavigationBar />
      <main>
        <HeroSection />
        <OpportunitySection />
        <ServicesSection />
        <IOTPlatformSection/>
        <OurERPSection/>
        <PlatformSection />
        <SolutionsSection />
        <IndustriesSection />
        <StatsSection />
        <UseCasesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
