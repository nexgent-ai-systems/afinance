import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaLinkedin, FaCalendar, FaCheckCircle } from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

const CallToAction = () => {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="contact" className="cta-section">
      <motion.div
        ref={ref}
        className="cta-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="cta-content" variants={itemVariants}>
          <div className="cta-logos">
            <img src="/Images/LOGO BLANCO nexgent.png" alt="NextGent" className="cta-logo" />
          </div>
          
          <h2>¿Listo para Transformar tu Negocio?</h2>
          <p className="cta-subtitle">
            Agenda una reunión con nuestro equipo y descubre cómo podemos ayudarte
          </p>
        </motion.div>

        <motion.div className="contact-options" variants={containerVariants}>
          <motion.a 
            href="mailto:info@nexgent.io" 
            className="contact-card"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEnvelope className="contact-icon" />
            <h3>Email</h3>
            <p>info@nexgent.io</p>
          </motion.a>

          <motion.a 
            href="tel:+34684486647" 
            className="contact-card"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaPhone className="contact-icon" />
            <h3>Teléfono</h3>
            <p>684 486 647</p>
          </motion.a>

          <motion.a 
            href="https://calendly.com/nexgent-demo/30min" 
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaCalendar className="contact-icon" />
            <h3>Agenda una Demo</h3>
            <p>Reunión virtual</p>
          </motion.a>

          <motion.a 
            href="https://www.linkedin.com/company/nexgentai/" 
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaLinkedin className="contact-icon" />
            <h3>LinkedIn</h3>
            <p>Conéctate con nosotros</p>
          </motion.a>
        </motion.div>

        <motion.div className="cta-features" variants={itemVariants}>
          <div className="cta-feature">
            <span className="feature-check"><FaCheckCircle /></span>
            <p>Consulta inicial gratuita</p>
          </div>
          <div className="cta-feature">
            <span className="feature-check"><FaCheckCircle /></span>
            <p>Demo personalizada de la solución</p>
          </div>
          <div className="cta-feature">
            <span className="feature-check"><FaCheckCircle /></span>
            <p>Análisis de viabilidad sin compromiso</p>
          </div>
        </motion.div>

      </motion.div>
    </section>
  )
}

export default CallToAction

