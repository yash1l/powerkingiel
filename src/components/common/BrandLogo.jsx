import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/images/powerkingiel-logo.jpg';
import { siteConfig } from '../../data/siteData';
import './BrandLogo.css';

function BrandLogo({ size = 'md' }) {
  return (
    <Link to="/" className={`brand-logo brand-logo--${size}`} aria-label={siteConfig.fullTitle}>
      <div className="brand-logo__image-wrap">
        <img
          src={logoImg}
          alt={`${siteConfig.companyName} logo`}
          className="brand-logo__image"
        />
      </div>
      <div className="brand-logo__text">
        <span className="brand-logo__name">{siteConfig.companyName}</span>
        <span className="brand-logo__tagline">{siteConfig.tagline}</span>
      </div>
    </Link>
  );
}

export default BrandLogo;
