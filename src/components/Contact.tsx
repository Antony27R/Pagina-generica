import React, { useState } from 'react';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormStatus {
  type: 'success' | 'error' | null;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [status, setStatus] = useState<FormStatus>({
    type: null,
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const re = /^[0-9+\-\s()]{10,20}$/;
    return re.test(phone);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    // Validaciones
    if (!formData.name.trim()) {
      setStatus({ type: 'error', message: 'El nombre es requerido' });
      setIsSubmitting(false);
      return;
    }

    if (!formData.email.trim()) {
      setStatus({ type: 'error', message: 'El correo electrónico es requerido' });
      setIsSubmitting(false);
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus({ type: 'error', message: 'El correo electrónico no es válido' });
      setIsSubmitting(false);
      return;
    }

    if (!formData.phone.trim()) {
      setStatus({ type: 'error', message: 'El teléfono es requerido' });
      setIsSubmitting(false);
      return;
    }

    if (!validatePhone(formData.phone)) {
      setStatus({ type: 'error', message: 'El teléfono no es válido' });
      setIsSubmitting(false);
      return;
    }

    if (!formData.message.trim()) {
      setStatus({ type: 'error', message: 'El mensaje es requerido' });
      setIsSubmitting(false);
      return;
    }

    // Simular envío
    setTimeout(() => {
      setStatus({
        type: 'success',
        message: '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo en las próximas 24 horas.'
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  const companyInfo = {
    name: 'NexTech',
    phone: '+52 (55) 1234 5678',
    email: 'contacto@nextech.mx',
    address: 'Av. Paseo de la Reforma 123, Col. Juárez, Ciudad de México, 06600',
    schedule: 'Lunes a Viernes: 9:00 - 18:00 | Sábados: 10:00 - 14:00',
    social: {
      facebook: 'https://facebook.com/nextech',
      twitter: 'https://twitter.com/nextech',
      linkedin: 'https://linkedin.com/company/nextech',
      instagram: 'https://instagram.com/nextech'
    }
  };

  return (
    <section id="contacto" className="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Contacto</span>
          <h2 className="section-title">Conversemos sobre <span className="accent-text">tu proyecto</span></h2>
          <p className="section-description">
            Estamos listos para ayudarte a transformar tu negocio. 
            Cuéntanos tu idea y te contactaremos a la brevedad.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info fade-in-up">
            <div className="info-card">
              <h3 className="info-title">Información de Contacto</h3>
              
              <div className="info-items">
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div>
                    <h4>Dirección</h4>
                    <p>{companyInfo.address}</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div>
                    <h4>Teléfono</h4>
                    <p>{companyInfo.phone}</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">✉️</div>
                  <div>
                    <h4>Email</h4>
                    <p>{companyInfo.email}</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">⏰</div>
                  <div>
                    <h4>Horario</h4>
                    <p>{companyInfo.schedule}</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h4>Síguenos</h4>
                <div className="social-icons">
                  <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                    <span className="social-emoji">📘</span>
                  </a>
                  <a href={companyInfo.social.twitter} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
                    <span className="social-emoji">🐦</span>
                  </a>
                  <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                    <span className="social-emoji">🔗</span>
                  </a>
                  <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                    <span className="social-emoji">📷</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container fade-in-up">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nombre completo *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Juan Pérez"
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Correo electrónico *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="juan@ejemplo.com"
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Teléfono *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+52 55 1234 5678"
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Mensaje *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Cuéntanos sobre tu proyecto..."
                  disabled={isSubmitting}
                />
              </div>

              {status.type && (
                <div className={`form-message ${status.type}`}>
                  {status.message}
                </div>
              )}

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;