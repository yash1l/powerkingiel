import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ProductsSection from '../components/sections/ProductsSection';
import GlobalTradeSection from '../components/sections/GlobalTradeSection';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProductsSection preview />
      <GlobalTradeSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}

export default HomePage;
