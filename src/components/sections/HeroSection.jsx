import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Globe, ShieldCheck, MapPin, ChevronRight } from 'lucide-react';
import logoArtwork from '../../assets/images/powerkingiel-logo.jpg';
import iphoneProImg from '../../assets/images/products/iphone-pro.jpg';
import samsungUltraImg from '../../assets/images/products/samsung-ultra.jpg';
import pixelProImg from '../../assets/images/products/pixel-pro.jpg';
import ganChargerImg from '../../assets/images/products/gan-charger.jpg';
import { heroStats } from '../../data/siteData';
import './HeroSection.css';

const heroProducts = [
  {
    id: 'apple-16-pro-max',
    brand: 'Apple iPhone',
    shortLabel: 'iPhone 16 Pro',
    name: 'Apple iPhone 16 Pro Max',
    spec: '6.9" Super Retina XDR • A18 Pro • Unlocked',
    moq: 'MOQ: 5 Units',
    categoryPath: '/products?category=Apple%20iPhone',
    image: iphoneProImg,
  },
  {
    id: 'samsung-s25-ultra',
    brand: 'Samsung Galaxy',
    shortLabel: 'Galaxy S25 Ultra',
    name: 'Samsung Galaxy S25 Ultra',
    spec: 'Snapdragon 8 Elite • S Pen • Global 5G',
    moq: 'MOQ: 5 Units',
    categoryPath: '/products?category=Samsung',
    image: samsungUltraImg,
  },
  {
    id: 'pixel-9-pro-xl',
    brand: 'Google Pixel',
    shortLabel: 'Pixel 9 Pro XL',
    name: 'Google Pixel 9 Pro XL',
    spec: 'Tensor G4 • 16GB RAM • Super Actua',
    moq: 'MOQ: 5 Units',
    categoryPath: '/products?category=Google%20Pixel',
    image: pixelProImg,
  },
  {
    id: 'pk-gan-140',
    brand: 'Power Gadgets',
    shortLabel: '140W GaN Pro',
    name: 'KingVolt 140W GaN Pro Charger',
    spec: '140W PD 3.1 • 4 Ports • US/EU/UK/JP',
    moq: 'MOQ: 20 Units',
    categoryPath: '/products?category=Power%20Gadgets',
    image: ganChargerImg,
  },
];

const brandShortcuts = [
  { label: 'Apple iPhone', to: '/products?category=Apple%20iPhone' },
  { label: 'Samsung Galaxy', to: '/products?category=Samsung' },
  { label: 'Google Pixel', to: '/products?category=Google%20Pixel' },
  { label: 'Power Gadgets', to: '/products?category=Power%20Gadgets' },
];

function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroProducts.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeProduct = heroProducts[activeIdx];

  return (
    <section className="hero circuit-bg">
      <div className="hero__ambient-cyan" aria-hidden="true" />
      <div className="hero__ambient-gold" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <span className="badge-pill badge-pill--gold">
            <Zap size={14} /> Global Electronics &amp; Power Wholesale
          </span>

          <h1 className="hero__title">
            Global Supply for{' '}
            <span className="gradient-text">Flagship Tech &amp; Power</span>
          </h1>

          <p className="hero__subtitle">
            POWERKINGIEL connects international distributors and retailers with factory-unlocked{' '}
            <strong>Apple iPhone</strong>, <strong>Samsung Galaxy</strong>, and{' '}
            <strong>Google Pixel</strong> devices alongside GaN fast chargers and portable power
            hardware — dispatched worldwide in 1–3 business days.
          </p>

          <div className="hero__brand-pills" aria-label="Browse by brand">
            {brandShortcuts.map((brand) => (
              <Link key={brand.label} to={brand.to} className="hero__brand-pill">
                <span>{brand.label}</span>
                <ChevronRight size={14} />
              </Link>
            ))}
          </div>

          <div className="hero__actions">
            <Link to="/products" className="btn btn--primary">
              Explore Full Catalog <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Request Wholesale Quote
            </Link>
          </div>

          <div className="hero__trust">
            <span>
              <Globe size={16} /> FedEx • UPS • DHL Express
            </span>
            <span>
              <ShieldCheck size={16} /> Factory Unlocked &amp; QC Tested
            </span>
            <span>
              <MapPin size={16} /> Tsim Sha Tsui, Kowloon
            </span>
          </div>
        </div>

        <div
          className="hero__visual"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="hero__showcase-card">
            <div className="hero__brand-strip">
              <div className="hero__brand-badge">
                <img
                  src={logoArtwork}
                  alt="POWERKINGIEL — Power Gadget Company official emblem"
                  className="hero__brand-thumb"
                />
                <div>
                  <span className="hero__caption-label">Featured Wholesale Stock</span>
                  <strong className="hero__caption-title">POWERKINGIEL</strong>
                </div>
              </div>
              <span className="hero__caption-badge">B2B &amp; Export Ready</span>
            </div>

            <div className="hero__product-stage">
              <div className="hero__stage-spotlight" aria-hidden="true" />
              <div className="hero__stage-top">
                <Link to={activeProduct.categoryPath} className="hero__stage-brand">
                  {activeProduct.brand}
                </Link>
                <span className="hero__stage-moq">{activeProduct.moq}</span>
              </div>

              <div className="hero__stage-media">
                <img
                  key={activeProduct.id}
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  className="hero__product-main-img"
                />
              </div>
            </div>

            <div className="hero__stage-footer">
              <div className="hero__stage-info">
                <h2 className="hero__product-name">{activeProduct.name}</h2>
                <p className="hero__product-spec">{activeProduct.spec}</p>
              </div>
              <Link
                to={`/contact?product=${encodeURIComponent(activeProduct.name)}`}
                className="hero__product-inquire"
              >
                Get Quote <ArrowRight size={14} />
              </Link>
            </div>

            <div className="hero__thumb-grid" role="tablist" aria-label="Featured lineup">
              {heroProducts.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  onClick={() => setActiveIdx(idx)}
                  className={`hero__thumb-btn ${
                    idx === activeIdx ? 'hero__thumb-btn--active' : ''
                  }`}
                >
                  <div className="hero__thumb-frame">
                    <img src={item.image} alt={item.name} className="hero__thumb-img" />
                  </div>
                  <span className="hero__thumb-label">{item.shortLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero__stats">
          {heroStats.map((stat) => (
            <div key={stat.label} className="hero__stat-item">
              <div className="hero__stat-value">{stat.value}</div>
              <div className="hero__stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
