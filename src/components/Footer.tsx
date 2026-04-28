import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    servicios: [
      { name: 'Desarrollo de Software', href: '#servicios' },
      { name: 'Telefonía IP', href: '#servicios' },
      { name: 'Consultoría TI', href: '#servicios' },
      { name: 'Infraestructura', href: '#servicios' },
      { name: 'Soporte Técnico', href: '#servicios' }
    ],
    empresa: [
      { name: 'Sobre Nosotros', href: '#nosotros' },
      { name: 'Carreras', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Clientes', href: '#' }
    ],
    legal: [
      { name: 'Política de Privacidad', href: '#' },
      { name: 'Términos y Condiciones', href: '#' },
      { name: 'Aviso de Cookies', href: '#' }
    ]
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <span className="footer-logo">NexTech<span className="logo-dot">.</span></span>
              <p className="footer-description">
                Soluciones tecnológicas a la medida para impulsar la transformación digital de tu negocio.
                Innovación, calidad y compromiso en cada proyecto.
              </p>
            </div>

            <div className="footer-links-grid">
              <div className="footer-links-column">
                <h4 className="footer-title">Servicios</h4>
                <ul className="footer-list">
                  {footerLinks.servicios.map((link, index) => (
                    <li key={index}>
                      <a href={link.href} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-links-column">
                <h4 className="footer-title">Empresa</h4>
                <ul className="footer-list">
                  {footerLinks.empresa.map((link, index) => (
                    <li key={index}>
                      <a href={link.href} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-links-column">
                <h4 className="footer-title">Legal</h4>
                <ul className="footer-list">
                  {footerLinks.legal.map((link, index) => (
                    <li key={index}>
                      <a href={link.href} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="copyright">
              <p>&copy; {currentYear} NexTech. Todos los derechos reservados.</p>
            </div>
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="Facebook">
                <span className="social-emoji">📘</span>
              </a>
              <a href="#" className="footer-social-link" aria-label="Twitter">
                <span className="social-emoji">🐦</span>
              </a>
              <a href="#" className="footer-social-link" aria-label="LinkedIn">
                <span className="social-emoji">🔗</span>
              </a>
              <a href="#" className="footer-social-link" aria-label="Instagram">
                <span className="social-emoji">📷</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;