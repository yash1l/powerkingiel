import React from 'react';
import PageBanner from '../components/common/PageBanner';
import ProductsSection from '../components/sections/ProductsSection';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';

function ProductsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Hardware Catalog"
        title="Apple iPhone, Samsung Galaxy, Google Pixel & Power Gadgets"
        subtitle="Browse our complete wholesale lineup across factory-unlocked flagship smartphones, foldables, GaN chargers, PD power banks, and charging docks."
      />
      <ProductsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}

export default ProductsPage;
