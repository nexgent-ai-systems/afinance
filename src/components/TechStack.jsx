import { motion } from 'framer-motion'
import { 
  FaBrain, 
  FaCloud, 
  FaLock, 
  FaCode,
  FaMicrochip,
  FaDatabase
} from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

const TechStack = () => {
  const [inView, setInView] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.2 }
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

  const technologies = [
    {
      icon: <FaBrain />,
      title: 'IA Avanzada',
      items: ['GPT-4', 'Claude', 'Modelos personalizados', 'NLP de última generación'],
    },
    {
      icon: <FaCloud />,
      title: 'Infraestructura Cloud',
      items: ['AWS', 'Azure', 'Alta disponibilidad', 'Escalabilidad automática'],
    },
    {
      icon: <FaLock />,
      title: 'Seguridad',
      items: ['Encriptación end-to-end', 'GDPR compliant', 'Backups automáticos', 'Auditoría completa'],
    },
    {
      icon: <FaCode />,
      title: 'Desarrollo',
      items: ['React/Node.js', 'Python/FastAPI', 'APIs RESTful', 'Arquitectura moderna'],
    },
    {
      icon: <FaMicrochip />,
      title: 'Procesamiento',
      items: ['Real-time', 'Machine Learning', 'Deep Learning', 'Computer Vision'],
    },
    {
      icon: <FaDatabase />,
      title: 'Gestión de Datos',
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'Data Analytics'],
    },
  ]

  return (
    <section id="tech" className="tech-section">
      <motion.div
        ref={ref}
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2>Tecnología de Vanguardia</h2>
          <p className="section-subtitle">
            Utilizamos las herramientas más avanzadas del mercado
          </p>
        </motion.div>

        <motion.div className="tech-grid" variants={containerVariants}>
          {technologies.map((tech, index) => (
            <motion.div 
              key={index} 
              className="tech-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="tech-icon">{tech.icon}</div>
              <h3>{tech.title}</h3>
              <ul>
                {tech.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="implementation-timeline" variants={itemVariants}>
          <h3>Timeline de Implementación</h3>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker">1</div>
              <div className="timeline-content">
                <h4>Semana 1: Análisis</h4>
                <p>Reunión inicial, análisis de necesidades y definición de requisitos</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">2</div>
              <div className="timeline-content">
                <h4>Semana 2: Diseño</h4>
                <p>Diseño de la solución, arquitectura y prototipos</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">3</div>
              <div className="timeline-content">
                <h4>Semana 3-4: Desarrollo</h4>
                <p>Desarrollo de la solución, integraciones y pruebas</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">4</div>
              <div className="timeline-content">
                <h4>Semana 5: Implementación</h4>
                <p>Despliegue en producción, formación del equipo y ajustes finales</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">5</div>
              <div className="timeline-content">
                <h4>Ongoing: Soporte</h4>
                <p>Mantenimiento continuo, mejoras y optimizaciones</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default TechStack

