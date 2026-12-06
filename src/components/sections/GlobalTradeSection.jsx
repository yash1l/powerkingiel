import React from 'react';
import { Truck } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { tradeSteps, shippingPartners } from '../../data/siteData';
import './GlobalTradeSection.css';

function GlobalTradeSection() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Global Trade & Logistics"
          title="Seamless Wholesale Fulfillment From Inquiry to Delivery"
          subtitle="Inspired by international electronics export standards—clear communication, strict pre-shipment inspection, and rapid global courier dispatch."
        />

        <div className="grid grid-4">
          {tradeSteps.map((item) => (
            <div key={item.step} className="trade-step">
              <div className="trade-step__number">{item.step}</div>
              <h3 className="trade-step__title">{item.title}</h3>
              <p className="trade-step__desc">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="logistics-strip">
          {shippingPartners.map((partner) => (
            <div key={partner.name} className="logistics-strip__item">
              <Truck size={20} />
              <div>
                <div className="logistics-strip__name">{partner.name}</div>
                <div className="logistics-strip__note">{partner.note}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GlobalTradeSection;
