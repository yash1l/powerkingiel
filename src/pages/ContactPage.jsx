import React from 'react';
import PageBanner from '../components/common/PageBanner';
import ContactSection from '../components/sections/ContactSection';
import FaqSection from '../components/sections/FaqSection';

function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Request Wholesale Pricing & Export Support"
        subtitle="Speak directly with a POWERKINGIEL account specialist for stock availability, volume discounts, or custom OEM packaging."
      />
      <ContactSection />
      <FaqSection />
    </>
  );
}

export default ContactPage;
