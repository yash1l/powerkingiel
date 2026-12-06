import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { faqItems } from '../../data/siteData';
import './FaqSection.css';

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title="Wholesale & Technical Questions"
          subtitle="Quick answers on order processing, international shipping, compliance certifications, and OEM options."
        />

        <div className="faq-list">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                <button
                  type="button"
                  className="faq-item__trigger"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <ChevronDown size={20} className="faq-item__chevron" />
                </button>
                {isOpen && <div className="faq-item__answer">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
