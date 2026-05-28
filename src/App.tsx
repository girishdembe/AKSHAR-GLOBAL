import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import IndustrialMaterialsSection from './components/IndustrialMaterialsSection';
import TurnkeySolutionsSection from './components/TurnkeySolutionsSection';
import AgroProductsSection from './components/AgroProductsSection';
import InquiryBuilder from './components/InquiryBuilder';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // SFS standard scroll observation for highlighted navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'materials', 'turnkey', 'agro', 'faqs'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExploreToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-slate-950 font-sans">
      
      {/* Header element */}
      <Header activeSection={activeSection} />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero
          onExploreMaterials={() => handleExploreToSection('#materials')}
          onExploreTurnkey={() => handleExploreToSection('#turnkey')}
          onExploreAgro={() => handleExploreToSection('#agro')}
          onOpenRFQ={() => handleExploreToSection('#inquiry-builder')}
        />

        {/* Industrial Section */}
        <IndustrialMaterialsSection />

        {/* Turnkey Stepper Section */}
        <TurnkeySolutionsSection />

        {/* Agricultural Catalog */}
        <AgroProductsSection />

        {/* Inquiry Builder Workspace */}
        <InquiryBuilder />
      </main>

      {/* Footer block with FAQ accordion */}
      <Footer />
    </div>
  );
}
