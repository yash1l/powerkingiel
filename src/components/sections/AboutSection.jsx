import React from 'react';
import { BadgeDollarSign, Plane, ShieldCheck, Headphones } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { corePillars, siteConfig } from '../../data/siteData';
import './AboutSection.css';

const iconMap = {
  BadgeDollarSign,
  Plane,
  ShieldCheck,
  Headphones,
};

function AboutSection({ showExtendedStory = false }) {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="About POWERKINGIEL"
          title="Trusted Global Power Gadget Wholesale & Sourcing"
          subtitle="Built on reliability, competitive bulk pricing, and responsive account management—connecting retailers and distributors worldwide with high-demand power electronics."
        />

        {showExtendedStory && (
          <div className="about-story">
            <div className="about-story__card">
              <h3>Our Mission &amp; Global Footprint</h3>
              <p>
                Since {siteConfig.foundedYear}, <strong>{siteConfig.companyName}</strong> has
                focused on one clear goal: delivering dependable, safety-certified power gadgets
                at wholesale-ready pricing with zero friction from quote to delivery.
              </p>
              <p>
                Whether you are an electronics distributor, retail chain, corporate procurement
                team, or e-commerce brand, our account managers verify regional plug compatibility,
                handle commercial export paperwork, and ship rapidly via FedEx, UPS, and DHL.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-4">
          {corePillars.map((pillar) => {
            const IconComponent = iconMap[pillar.iconName] || ShieldCheck;
            return (
              <article key={pillar.id} className="pillar-card">
                <div className="pillar-card__icon">
                  <IconComponent size={24} />
                </div>
                <h3 className="pillar-card__title">{pillar.title}</h3>
                <p className="pillar-card__desc">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
