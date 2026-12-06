import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteConfig, products } from '../../data/siteData';
import './ContactSection.css';

function ContactSection() {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') || '';

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: productParam || products[0].name,
    quantity: '50–200 Units',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (productParam) {
      setFormData((prev) => ({ ...prev, product: productParam }));
    }
  }, [productParam]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `Wholesale Inquiry: ${formData.product} (${formData.quantity})`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProduct: ${formData.product}\nEstimated Quantity: ${formData.quantity}\n\nMessage:\n${formData.message}`
  );

  return (
    <section className="section section--alt" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contact & Trade Desk"
          title="Connect With POWERKINGIEL"
          subtitle="Reach out to our wholesale and export desk for tiered pricing, spec sheets, regional plug configurations, or OEM partnership inquiries."
        />

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card">
              <h3>Direct Support Channels</h3>
              <ul className="contact-details">
                <li>
                  <Mail size={18} />
                  <div>
                    <span className="contact-label">Wholesale &amp; Sales Email</span>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </div>
                </li>
                <li>
                  <Phone size={18} />
                  <div>
                    <span className="contact-label">Phone / WhatsApp Desk</span>
                    <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
                  </div>
                </li>
                <li>
                  <Clock size={18} />
                  <div>
                    <span className="contact-label">Business Hours</span>
                    <span>{siteConfig.businessHours}</span>
                    <small>{siteConfig.weekendNote}</small>
                  </div>
                </li>
              </ul>
            </div>

            <div className="contact-offices">
              {siteConfig.offices.map((office) => (
                <div key={office.name} className="contact-card">
                  <div className="office-header">
                    <MapPin size={18} />
                    <h4>{office.name}</h4>
                  </div>
                  <p className="office-address">
                    {office.addressLine1}
                    <br />
                    {office.addressLine2}
                  </p>
                  <div className="office-meta">
                    <span>
                      Tel: <a href={siteConfig.phoneHref}>{office.phone}</a>
                    </span>
                    <span>
                      Email: <a href={`mailto:${office.email}`}>{office.email}</a>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <CheckCircle2 size={44} />
                <h3>Inquiry Prepared</h3>
                <p>
                  Thank you, <strong>{formData.name || 'Partner'}</strong>. Your request for{' '}
                  <strong>{formData.product}</strong> ({formData.quantity}) is ready.
                </p>
                <p className="contact-success__hint">
                  Because this is a static website, click below to send directly via your email
                  app, or reset to edit your inquiry.
                </p>
                <div className="contact-success__actions">
                  <a
                    href={`mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="btn btn--primary"
                  >
                    <Mail size={17} /> Send via Email Client
                  </a>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3>Request Wholesale Quotation</h3>
                <div className="form-row">
                  <label className="form-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Alex Morgan"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="form-field">
                    <span>Company Name</span>
                    <input
                      type="text"
                      name="company"
                      placeholder="Volt Distribution Ltd."
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span>Business Email *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="buyer@company.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="form-field">
                    <span>Phone / WhatsApp *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+852 55249421"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span>Product Interest</span>
                    <select name="product" value={formData.product} onChange={handleChange}>
                      {products.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name} ({item.powerSpec})
                        </option>
                      ))}
                      <option value="Mixed Wholesale Assortment">Mixed Wholesale Assortment</option>
                    </select>
                  </label>
                  <label className="form-field">
                    <span>Estimated Volume</span>
                    <select name="quantity" value={formData.quantity} onChange={handleChange}>
                      <option value="Sample Order (5–15 Units)">Sample Order (5–15 Units)</option>
                      <option value="50–200 Units">50–200 Units</option>
                      <option value="200–1,000 Units">200–1,000 Units</option>
                      <option value="1,000+ Units / OEM">1,000+ Units / OEM</option>
                    </select>
                  </label>
                </div>

                <label className="form-field">
                  <span>Destination Country, Plug Standard &amp; Notes *</span>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder="Share target shipping destination, regional plug type (US/EU/UK/JP), or OEM branding requirements..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </label>

                <button type="submit" className="btn btn--primary contact-submit">
                  <Send size={17} /> Submit Wholesale Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
