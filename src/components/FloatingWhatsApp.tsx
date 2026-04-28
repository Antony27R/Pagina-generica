// FloatingWhatsApp.tsx
import React, { useEffect, useState } from 'react';
import './FloatingWhatsApp.css';

/**
 * FloatingWhatsApp - Chat flotante que simula un chat embebido.
 * - El usuario escribe en la UI del sitio.
 * - Al pulsar Enviar se abre WhatsApp Web / App con el texto.
 * - Emite eventos custom para que otros widgets (3CX) se minimicen/cierren.
 */

const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [messages, setMessages] = useState<{ from: 'user' | 'bot'; text: string }[]>([]);

  // Reemplaza aquí por tu número en formato internacional (sin +)
 // const whatsappNumber = '5215517961589';

    const whatsappNumber = '5215573247577';


  useEffect(() => {
    // Cuando otro widget (3cx) se abre, minimizamos/ocultamos WhatsApp
    const on3cxOpened = () => setIsOpen(false);
    window.addEventListener('3cx-opened', on3cxOpened as EventListener);
    return () => window.removeEventListener('3cx-opened', on3cxOpened as EventListener);
  }, []);

  // Abrir/minimizar
  const openChat = () => {
    setIsOpen(true);
    // Notificar a otros widgets que WhatsApp se abrió
    window.dispatchEvent(new CustomEvent('whatsapp-opened'));
  };

  const closeChat = () => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent('whatsapp-closed'));
  };

  // Enviar mensaje: simulamos el intercambio y luego abrimos WhatsApp con el texto listo
  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    // añadimos el mensaje a la lista (simulación)
    setMessages(prev => [...prev, { from: 'user', text }]);
    setMessage('');
    // simulamos respuesta automatizada (opcional)
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'bot', text: 'Gracias, te contactaremos por WhatsApp.' }]);
    }, 800);

    // Finalmente abrimos WhatsApp Web/App con el mensaje
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Handler del formulario (evita que haga submit normal)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(message);
  };

  return (
    <div className="floating-whatsapp-container" aria-live="polite">
      {/* Botón flotante - igual tamaño que el otro para consistencia */}
      {!isOpen && (
        <button
          className="floating-whatsapp-button"
          aria-label="Chatea por WhatsApp"
          onClick={openChat}
          title="Abrir chat WhatsApp"
        >
          <img src="/whatsapp-icon.png" alt="WhatsApp" className="whatsapp-icon" />
        </button>
      )}

      {isOpen && (
        <div className="whatsapp-window" role="dialog" aria-modal="false">
          <div className="whatsapp-header">
            <div>
              <strong>Soporte por WhatsApp</strong>
              <div className="whatsapp-subtitle">Responderemos por tu WhatsApp</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-open-external"
                title="Abrir en WhatsApp"
              >
                Abrir en WhatsApp
              </a>
              <button className="close-button" onClick={closeChat} aria-label="Cerrar">
                ×
              </button>
            </div>
          </div>

          <div className="whatsapp-body">
            {/* Mensajes simulados */}
            <div className="whatsapp-messages" role="log" aria-live="polite">
              {messages.length === 0 && (
                <div className="whatsapp-empty">Escribe tu mensaje y pulsa enviar. Se abrirá WhatsApp para completar el envío.</div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`wa-message ${m.from === 'user' ? 'wa-user' : 'wa-bot'}`}>
                  {m.text}
                </div>
              ))}
            </div>

            {/* Formulario de entrada (con fondo) */}
            <form className="whatsapp-input-form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="whatsapp-input"
                placeholder="Escribe tu mensaje..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button type="submit" className="whatsapp-send-btn" aria-label="Enviar mensaje">
                Enviar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FloatingWhatsApp;
