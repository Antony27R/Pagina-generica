import React, { useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
//import FloatingChat from './components/FloatingChat';

function App() {
  useEffect(() => {
    // Limpiar cualquier sesión al cargar la página
    const clearAllSessions = () => {
      try {
        Object.keys(localStorage).forEach(key => {
          if (key.includes('3cx') || key.includes('livechat') || key.includes('whatsapp')) {
            localStorage.removeItem(key);
          }
        });
      } catch (error) {
        console.error('Error clearing sessions:', error);
      }
    };

    clearAllSessions();
  }, []);

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    {/* <FloatingChat />*/}
    </div>
  );
}

export default App;