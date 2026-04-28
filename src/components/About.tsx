import React from 'react';
import './About.css';

const About: React.FC = () => {
  const stats = [
    { value: '10+', label: 'Años de experiencia' },
    { value: '200+', label: 'Clientes satisfechos' },
    { value: '500+', label: 'Proyectos entregados' },
    { value: '24/7', label: 'Soporte continuo' }
  ];

  const values = [
    {
      icon: '🎯',
      title: 'Innovación',
      description: 'Buscamos constantemente nuevas tecnologías para ofrecer soluciones de vanguardia.'
    },
    {
      icon: '🤝',
      title: 'Compromiso',
      description: 'Nos involucramos con los objetivos de nuestros clientes como si fueran propios.'
    },
    {
      icon: '⚡',
      title: 'Calidad',
      description: 'Mantenemos los más altos estándares en cada línea de código que escribimos.'
    }
  ];

  return (
    <section id="nosotros" className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content fade-in-up">
            <span className="section-subtitle">Nosotros</span>
            <h2 className="about-title">Transformando negocios a través de la tecnología</h2>
            <div className="about-text">
              <p>
                <strong>NexTech</strong> nació en 2014 con una misión clara: democratizar el acceso 
                a la tecnología de punta para empresas de todos los tamaños. Lo que comenzó como 
                un pequeño equipo de desarrolladores apasionados, hoy es una firma de consultoría 
                tecnológica con presencia en todo México.
              </p>
              <p>
                Nos especializamos en crear soluciones a la medida que resuelven problemas reales. 
                No creemos en productos genéricos; cada línea de código, cada configuración de red 
                y cada estrategia que diseñamos está pensada exclusivamente para las necesidades 
                específicas de nuestros clientes.
              </p>
              <p>
                Nuestro equipo multidisciplinario combina experiencia en desarrollo de software, 
                infraestructura, telecomunicaciones y ciberseguridad para ofrecer un acompañamiento 
                integral en el viaje de transformación digital de tu empresa.
              </p>
            </div>
            
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-values fade-in">
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h4 className="value-title">{value.title}</h4>
                  <p className="value-description">{value.description}</p>
                </div>
              ))}
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <div className="tech-pattern"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;