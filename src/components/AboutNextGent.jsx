import { motion } from 'framer-motion'
import { FaAward, FaUsers, FaLightbulb, FaShieldAlt, FaExternalLinkAlt } from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

const AboutNextGent = () => {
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
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="about" className="about-section">
      <motion.div
        ref={ref}
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <img src="/Images/LOGO BLANCO nexgent.png" alt="NextGent" className="section-logo" />
          <h2>¿Quiénes somos?</h2>
          <p className="section-subtitle">
            Agencia especializada en soluciones de Inteligencia Artificial para empresas
          </p>
        </motion.div>

        <motion.div className="about-content" variants={itemVariants}>
          <p className="about-description">
            En <strong>NextGent</strong>, desarrollamos soluciones de IA personalizadas que 
            transforman la forma en que las empresas operan. Especializados en automatización 
            inteligente y agentes conversacionales, ayudamos a nuestros clientes a optimizar 
            procesos, reducir costes y mejorar la experiencia de sus clientes.
          </p>
          <motion.a
            href="https://nexgent.io"
            target="_blank"
            rel="noopener noreferrer"
            className="visit-website-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Visita nuestra web
            <FaExternalLinkAlt style={{ marginLeft: '0.5rem' }} />
          </motion.a>
        </motion.div>

        <motion.div className="values-grid" variants={containerVariants}>
          <motion.div className="value-card" variants={itemVariants}>
            <FaLightbulb className="value-icon" />
            <h3>Innovación</h3>
            <p>Tecnología de vanguardia aplicada a problemas reales</p>
          </motion.div>
          <motion.div className="value-card" variants={itemVariants}>
            <FaAward className="value-icon" />
            <h3>Excelencia</h3>
            <p>Soluciones de máxima calidad y rendimiento</p>
          </motion.div>
          <motion.div className="value-card" variants={itemVariants}>
            <FaUsers className="value-icon" />
            <h3>Personalización</h3>
            <p>Cada solución adaptada a tus necesidades específicas</p>
          </motion.div>
          <motion.div className="value-card" variants={itemVariants}>
            <FaShieldAlt className="value-icon" />
            <h3>Confianza</h3>
            <p>Seguridad y privacidad garantizadas</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default AboutNextGent

