import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="hero">
      <div className="container hero-container">
        <div className="hero-content fade-in-up">
          <h1 className="hero-title">
            Soluciones Tecnológicas <span className="accent-text">A La Medida</span> De Tu Negocio
          </h1>
          <p className="hero-subtitle">
            Transformamos ideas en soluciones digitales innovadoras. 
            Desarrollo, infraestructura, consultoría y telefonía IP 
            para impulsar tu empresa al siguiente nivel.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToContact}>
              Contáctanos
            </button>
            <a href="#servicios" className="btn btn-outline">
              Nuestros Servicios
            </a>
          </div>
        </div>
        <div className="hero-image fade-in">
          <div className="hero-image-placeholder">
            <div className="tech-circles">
              <div className="circle circle-1"></div>
              <div className="circle circle-2"></div>
              <div className="circle circle-3"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;