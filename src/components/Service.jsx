import React from 'react';

const Service = () => {
  return (
    <div className="service-section">
      <h2 className="service-title">Our Services</h2>
      <p className="service-description">
        We provide high-quality web design and development services tailored to meet your business needs.
        Our offerings include responsive website development, custom UI/UX design, performance optimization,
        SEO integration, and full-stack web solutions.
      </p>

      <div className="service-cards">
        <div className="service-card">
          <h4>Web Development</h4>
          <p>Modern, responsive websites using React, Tailwind, and APIs.</p>
        </div>
        <div className="service-card">
          <h4>UI/UX Design</h4>
          <p>Pixel-perfect, user-friendly interfaces using Figma and CSS frameworks.</p>
        </div>
        <div className="service-card">
          <h4>API Integration</h4>
          <p>Secure and fast API setup for real-time dynamic data handling.</p>
        </div>
      </div>
    </div>
  );
};

export default Service;
