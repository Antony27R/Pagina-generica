import React, { useState, useEffect } from 'react'
import './FloatingChat.css'

const FloatingChat: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false)
  const [widgetLoaded, setWidgetLoaded] = useState<boolean>(false)
  const [sessionCleared, setSessionCleared] = useState<boolean>(false)

  // Función para limpiar datos de sesión del chat
  const clearChatSession = () => {
    try {
      // Limpiar localStorage
     // Elimina o comenta esta línea:
    // const keysToRemove = [
    //   '3cx_livechat_*',
    //   'livechat_*',
    //   'tcx_*',
    //   'callus_*',
    //   'wp-live-chat-*'
    // ]
    
    // O simplemente elimina la variable si no la usas en ninguna parte
    // El resto del código permanece igual

      
      // Eliminar todas las claves relacionadas con 3CX
      Object.keys(localStorage).forEach(key => {
        if (
          key.includes('3cx') || 
          key.includes('livechat') || 
          key.includes('tcx') || 
          key.includes('callus') ||
          key.includes('wp-live-chat')
        ) {
          localStorage.removeItem(key)
          console.log('Removed localStorage key:', key)
        }
      })

      // Limpiar sessionStorage también
      Object.keys(sessionStorage).forEach(key => {
        if (
          key.includes('3cx') || 
          key.includes('livechat') || 
          key.includes('tcx') || 
          key.includes('callus') ||
          key.includes('wp-live-chat')
        ) {
          sessionStorage.removeItem(key)
          console.log('Removed sessionStorage key:', key)
        }
      })

      // Limpiar cookies específicas de 3CX
      document.cookie.split(";").forEach(cookie => {
        const name = cookie.split("=")[0].trim()
        if (
          name.includes('3cx') || 
          name.includes('livechat') || 
          name.includes('tcx') ||
          name.includes('callus')
        ) {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
          console.log('Removed cookie:', name)
        }
      })

      console.log('Chat session cleared successfully')
      setSessionCleared(true)
    } catch (error) {
      console.error('Error clearing chat session:', error)
    }
  }

  // Limpiar sesión al montar el componente (cuando la página carga)
  useEffect(() => {
    // Limpiar cada vez que se carga la página (opcional, puedes ajustar la frecuencia)
    clearChatSession()
    
    // También limpiar cuando el usuario cierra el chat
    return () => {
      if (!isChatOpen) {
        clearChatSession()
      }
    }
  }, []) // Solo al montar

  const closeChat = () => {
    setIsChatOpen(false)
    // Limpiar datos cuando se cierra el chat
    setTimeout(clearChatSession, 1000)
  }

  // Cargar el script de 3CX
  useEffect(() => {
    if (!document.getElementById('tcx-callus-js')) {
      const script = document.createElement('script')
      script.src = 'https://downloads-global.3cx.com/downloads/livechatandtalk/v1/callus.js'
      script.id = 'tcx-callus-js'
      script.charset = 'utf-8'
      script.defer = true
      script.onload = () => {
        console.log('3CX script loaded')
        setWidgetLoaded(true)
      }
      document.head.appendChild(script)
    } else {
      setWidgetLoaded(true)
    }
  }, [])

  useEffect(() => {
    // Cuando WhatsApp se abre, cerramos este chat 3CX
    const onWhatsAppOpened = () => {
      setIsChatOpen(false)
      clearChatSession() // Limpiar también al cambiar a WhatsApp
    }
    window.addEventListener('whatsapp-opened', onWhatsAppOpened as EventListener)
    return () => window.removeEventListener('whatsapp-opened', onWhatsAppOpened as EventListener)
  }, [])

  // Cuando abras 3CX notifica a otros
  const toggleChat = () => {
    const next = !isChatOpen
    setIsChatOpen(next)
    
    // Limpiar datos ANTES de abrir el chat
    if (next) {
      clearChatSession()
      // Pequeño delay para que se limpie antes de cargar el widget
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('3cx-opened'))
      }, 100)
    } else {
      window.dispatchEvent(new CustomEvent('3cx-closed'))
    }
  }

  // Función para forzar nuevo usuario en el widget
  const forceNewUserSession = () => {
    // Esta función se llamará cuando el widget se inicialice
    setTimeout(() => {
      // Intentar acceder al objeto global del widget 3CX
      const widget = document.querySelector('call-us')
      if (widget && (widget as any).resetChat) {
        (widget as any).resetChat()
        console.log('Chat widget reset forced')
      }
    }, 500)
  }

  // Inicializar el widget cuando esté listo
  useEffect(() => {
    if (isChatOpen && widgetLoaded) {
      const initializeWidget = () => {
        // Remover widget existente si hay
        const existingWidget = document.getElementById('wp-live-chat-by-3CX')
        if (existingWidget) {
          existingWidget.remove()
        }

        // Crear el widget con configuración forzada para nuevo usuario
        const widgetHTML = `
          <call-us 
            phonesystem-url="https://programadoresjava.my3cx.mx" 
            style="
              position:relative !important;
              width:100% !important;
              height:100% !important;
              border:none !important;
              font-size:14px !important;
              --call-us-main-accent-color:#0050a1 !important;
              --call-us-main-background-color:#FFFFFF !important;
              --call-us-plate-background-color:#0050a1 !important;
              --call-us-plate-font-color:#FFFFFF !important;
              --call-us-main-font-color:#292929 !important;
              --call-us-agent-bubble-color:#0050a110 !important;
            " 
            id="wp-live-chat-by-3CX" 
            minimized="false" 
            animation-style="noanimation" 
            party="LiveChat796169" 
            minimized-style="bubbleright" 
            allow-call="true" 
            allow-video="false" 
            allow-soundnotifications="true" 
            enable-mute="true" 
            enable-onmobile="true" 
            offline-enabled="true" 
            enable="true" 
            ignore-queueownership="false" 
            authentication="both" 
            show-operator-actual-name="true" 
            aknowledge-received="true" 
            gdpr-enabled="false" 
            message-userinfo-format="both" 
            message-dateformat="both" 
            lang="es" 
            button-icon-type="default" 
            greeting-visibility="none" 
            greeting-offline-visibility="none" 
            chat-delay="0" 
            enable-direct-call="false" 
            enable-ga="false"
            data-reset-on-open="true"
          ></call-us>
        `

        const container = document.getElementById('chat-widget-container')
        if (container) {
          container.innerHTML = widgetHTML
          
          // Forzar nueva sesión después de cargar el widget
          forceNewUserSession()
        }
      }

      // Pequeño delay para asegurar que el DOM esté listo
      setTimeout(initializeWidget, 200)
    }
  }, [isChatOpen, widgetLoaded, sessionCleared])

  // Función para limpiar datos periódicamente (cada 5 minutos)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isChatOpen) {
        clearChatSession()
      }
    }, 5 * 60 * 1000) // 5 minutos

    return () => clearInterval(interval)
  }, [isChatOpen])

  return (
    <div className="floating-chat-container">
      <button
        className="floating-chat-button"
        aria-label="¿Necesitas ayuda?"
        onClick={toggleChat}
      >
        <div className="button-content">
          <img
            src="./impera13_Mesa de trabajo 1.png"
            alt="Asistente virtual"
            className="avatar-image"
          />
        </div>
      </button>

      {isChatOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-title">
              <h3>¿Algo en lo que pueda ayudarte?</h3>
              <small style={{color: '#666', fontSize: '12px'}}>
                Por favor, ingresa tu nombre y correo para comenzar
              </small>
            </div>
            <button className="close-button" onClick={closeChat}>
              ×
            </button>
          </div>

          <div className="chat-real-content">
            <div id="chat-widget-container" className="widget-container">
              {!widgetLoaded && (
                <div className="chat-loading">
                  <p>Cargando chat...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FloatingChat