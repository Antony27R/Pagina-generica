import React from 'react';
import './Services.css';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: 'Desarrollo de Software',
      description: 'Creamos aplicaciones web y móviles personalizadas para optimizar tus procesos de negocio.',
      icon: '💻',
      features: ['Aplicaciones Web', 'Apps Móviles', 'Sistemas a Medida', 'API Rest']
    },
    {
      id: 2,
      title: 'Telefonía IP',
      description: 'Comunicación unificada con tecnología VoIP para reducir costos y mejorar la productividad.',
      icon: '📞',
      features: ['Centralitas Virtuales', 'CRM Integrado', 'Grabación de Llamadas', 'Soporte 24/7']
    },
    {
      id: 3,
      title: 'Consultoría TI',
      description: 'Asesoramiento estratégico para transformar digitalmente tu empresa con las mejores prácticas.',
      icon: '📊',
      features: ['Transformación Digital', 'Ciberseguridad', 'Cloud Computing', 'DevOps']
    },
    {
      id: 4,
      title: 'Infraestructura',
      description: 'Diseño e implementación de infraestructura tecnológica robusta y escalable.',
      icon: '🖥️',
      features: ['Servidores', 'Redes', 'Virtualización', 'Respaldo']
    },
    {
      id: 5,
      title: 'Soporte Técnico',
      description: 'Mantenimiento preventivo y correctivo para garantizar la continuidad de tu negocio.',
      icon: '🔧',
      features: ['Mesa de Ayuda', 'Monitoreo 24/7', 'Soporte Remoto', 'Mantenimiento']
    },
    {
      id: 6,
      title: 'Cloud Computing',
      description: 'Soluciones en la nube para mayor flexibilidad, escalabilidad y reducción de costos.',
      icon: '☁️',
      features: ['AWS', 'Azure', 'Google Cloud', 'Híbrida']
    }
  ];

  return (
    <section id="servicios" className="services">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Nuestros Servicios</span>
          <h2 className="section-title">Soluciones <span className="accent-text">Tecnológicas</span> Integrales</h2>
          <p className="section-description">
            Ofrecemos un portafolio completo de servicios tecnológicos diseñados 
            para impulsar la transformación digital de tu empresa.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card fade-in-up">
              <div className="service-icon">
                <span className="service-icon-emoji">{service.icon}</span>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-features">
                {service.features.map((feature, index) => (
                  <span key={index} className="feature-tag">{feature}</span>
                ))}
              </div>
              <button className="service-btn">Saber más</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;