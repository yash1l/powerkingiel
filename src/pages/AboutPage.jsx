import React from 'react';
import PageBanner from '../components/common/PageBanner';
import AboutSection from '../components/sections/AboutSection';
import GlobalTradeSection from '../components/sections/GlobalTradeSection';
import ContactSection from '../components/sections/ContactSection';

function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Company Profile"
        title="Global Wholesale Partner for Modern Power Gadgets"
        subtitle="POWERKINGIEL bridges precision power-electronics engineering with fast, dependable B2B wholesale distribution across international markets."
      />
      <AboutSection showExtendedStory />
      <GlobalTradeSection />
      <ContactSection />
    </>
  );
}

export default AboutPage;
