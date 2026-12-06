import React from 'react';
import './PageBanner.css';

function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <section className="page-banner circuit-bg">
      <div className="container page-banner__inner">
        {eyebrow && <span className="badge-pill">{eyebrow}</span>}
        <h1 className="page-banner__title">{title}</h1>
        {subtitle && <p className="page-banner__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageBanner;
