import { motion } from 'framer-motion'
import { 
  FaBrain, 
  FaWhatsapp, 
  FaEnvelope, 
  FaPhone,
  FaRobot,
  FaClock,
  FaChartLine,
  FaUserFriends,
  FaTimesCircle,
  FaCheckCircle,
  FaArrowRight,
  FaInbox,
  FaComments,
  FaChartBar,
  FaUserCheck
} from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

const APropertiesSolution = () => {
  const [inView, setInView] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  }

  const channels = [
    {
      icon: <FaWhatsapp />,
      title: 'WhatsApp',
      description: 'Respuestas instantáneas en el canal preferido de tus clientes',
      color: '#25D366',
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      description: 'Gestión inteligente de correos con respuestas personalizadas',
      color: '#EA4335',
    },
    {
      icon: <FaPhone />,
      title: 'Teléfono',
      description: 'Atención telefónica con voz natural y conversaciones fluidas',
      color: '#4285F4',
    },
  ]

  const capabilities = [
    {
      icon: <FaUserFriends />,
      title: 'Cualificación de Leads',
      description: 'Identifica automáticamente los leads más prometedores',
    },
    {
      icon: <FaClock />,
      title: 'Disponibilidad 24/7',
      description: 'Tu equipo virtual nunca descansa, siempre disponible',
    },
    {
      icon: <FaChartLine />,
      title: 'Análisis de Conversaciones',
      description: 'Insights valiosos de cada interacción con clientes',
    },
    {
      icon: <FaRobot />,
      title: 'Respuestas Personalizadas',
      description: 'Adaptadas al contexto y necesidades de cada cliente',
    },
  ]

  return (
    <section id="aproperties" className="solution-section aproperties-section">
      <motion.div
        ref={ref}
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <img src="/Images/LOGO A PROPERTIES.svg" alt="aProperties" className="section-logo-large" />
          <h2>Solución para aProperties</h2>
          <div className="solution-badge ai">
            <FaBrain />
            <span>Agente de IA para Gestión de Leads</span>
          </div>
        </motion.div>

        <motion.div className="problem-solution" variants={itemVariants}>
          <div className="problem-box">
            <h3><FaTimesCircle style={{ marginRight: '10px', verticalAlign: 'middle' }} />Situación Actual</h3>
            <ul>
              <li>Gran volumen de leads diarios difícil de gestionar</li>
              <li>Tiempo de respuesta variable según disponibilidad</li>
              <li>Equipo saturado con consultas repetitivas</li>
              <li>Pérdida de oportunidades fuera de horario laboral</li>
            </ul>
          </div>

          <div className="arrow-divider"><FaArrowRight /></div>

          <div className="solution-box">
            <h3><FaCheckCircle style={{ marginRight: '10px', verticalAlign: 'middle' }} />Con NextGent</h3>
            <ul>
              <li>Respuesta instantánea a todos los leads</li>
              <li>Disponibilidad 24/7 sin coste adicional</li>
              <li>Equipo enfocado en conversiones de calidad</li>
              <li>0% de oportunidades perdidas</li>
            </ul>
          </div>
        </motion.div>

        <motion.div className="channels-section" variants={itemVariants}>
          <h3>Canales de Comunicación Integrados</h3>
          <div className="channels-grid">
            {channels.map((channel, index) => (
              <motion.div 
                key={index} 
                className="channel-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <div className="channel-icon" style={{ color: channel.color }}>
                  {channel.icon}
                </div>
                <h4>{channel.title}</h4>
                <p>{channel.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div className="capabilities-grid" variants={containerVariants}>
          {capabilities.map((capability, index) => (
            <motion.div key={index} className="capability-box" variants={itemVariants}>
              <div className="capability-icon">{capability.icon}</div>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="ai-workflow" variants={itemVariants}>
          <h3>¿Cómo Funciona el Agente de IA?</h3>
          <div className="workflow-steps">
            <div className="workflow-step">
              <div className="step-icon"><FaInbox /></div>
              <h4>1. Recepción</h4>
              <p>El lead contacta por cualquier canal</p>
            </div>
            <div className="workflow-arrow"><FaArrowRight /></div>
            <div className="workflow-step">
              <div className="step-icon"><FaBrain /></div>
              <h4>2. Análisis</h4>
              <p>IA procesa la consulta y contexto</p>
            </div>
            <div className="workflow-arrow"><FaArrowRight /></div>
            <div className="workflow-step">
              <div className="step-icon"><FaComments /></div>
              <h4>3. Respuesta</h4>
              <p>Contestación personalizada instantánea</p>
            </div>
            <div className="workflow-arrow"><FaArrowRight /></div>
            <div className="workflow-step">
              <div className="step-icon"><FaChartBar /></div>
              <h4>4. Cualificación</h4>
              <p>Evalúa el interés y prioridad del lead</p>
            </div>
            <div className="workflow-arrow"><FaArrowRight /></div>
            <div className="workflow-step">
              <div className="step-icon"><FaUserCheck /></div>
              <h4>5. Derivación</h4>
              <p>Asigna leads calificados a tu equipo</p>
            </div>
          </div>
        </motion.div>

        <motion.div className="ai-features" variants={itemVariants}>
          <h3>Capacidades del Agente de IA</h3>
          <div className="features-list">
            <div className="feature-item">
              <span className="check-icon"><FaCheckCircle /></span>
              <div>
                <strong>Responde preguntas frecuentes</strong>
                <p>Información sobre propiedades, precios, ubicaciones, características...</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="check-icon"><FaCheckCircle /></span>
              <div>
                <strong>Agenda visitas automáticamente</strong>
                <p>Coordina horarios y confirma citas sin intervención humana</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="check-icon"><FaCheckCircle /></span>
              <div>
                <strong>Envía información personalizada</strong>
                <p>PDFs, fotos, videos de propiedades según las preferencias del cliente</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="check-icon"><FaCheckCircle /></span>
              <div>
                <strong>Hace seguimiento proactivo</strong>
                <p>Recontacta leads en el momento óptimo con mensajes relevantes</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="check-icon"><FaCheckCircle /></span>
              <div>
                <strong>Detecta intención de compra</strong>
                <p>Identifica señales de compra y alerta a tu equipo comercial</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="check-icon"><FaCheckCircle /></span>
              <div>
                <strong>Integración con tu CRM</strong>
                <p>Sincroniza toda la información automáticamente con tus sistemas</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div className="stats-section" variants={itemVariants}>
          <h3>Impacto Esperado</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Leads atendidos</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">&lt;30s</div>
              <div className="stat-label">Tiempo de respuesta</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Disponibilidad</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">+60%</div>
              <div className="stat-label">Conversión de leads</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default APropertiesSolution

