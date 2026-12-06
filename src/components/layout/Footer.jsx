import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { navLinks, siteConfig } from '../../data/siteData';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <BrandLogo size="lg" />
          <p className="footer__desc">{siteConfig.description}</p>
          <div className="footer__hours">
            <Clock size={16} />
            <div>
              <div>{siteConfig.businessHours}</div>
              <div className="footer__hours-muted">{siteConfig.weekendNote}</div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="footer__heading">Navigation</h4>
          <ul className="footer__list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="footer__link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Product Lines</h4>
          <ul className="footer__list">
            <li>
              <Link to="/products?category=Apple%20iPhone" className="footer__link">
                Apple iPhone Wholesale
              </Link>
            </li>
            <li>
              <Link to="/products?category=Samsung" className="footer__link">
                Samsung Galaxy Series
              </Link>
            </li>
            <li>
              <Link to="/products?category=Google%20Pixel" className="footer__link">
                Google Pixel Lineup
              </Link>
            </li>
            <li>
              <Link to="/products?category=Power%20Gadgets" className="footer__link">
                GaN &amp; Power Gadgets
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">Global Contact</h4>
          <ul className="footer__contact-list">
            <li>
              <Mail size={16} />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <Phone size={16} />
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            </li>
            <li>
              <MapPin size={16} />
              <span>
                {siteConfig.offices[0].addressLine1}, {siteConfig.offices[0].addressLine2}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            &copy; {currentYear} {siteConfig.companyName} ({siteConfig.tagline}). All rights reserved.
          </p>
          <p className="footer__bottom-note">
            Global Wholesale • Fast Shipping (FedEx / UPS / DHL) • CE &amp; FCC Compliant
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
