import { motion } from 'framer-motion'
import { FaRocket, FaChartLine, FaBrain } from 'react-icons/fa'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-logos" variants={itemVariants}>
          <img src="/Images/LOGO A RETAIL.svg" alt="aRetail" className="client-logo" />
          <span className="separator">+</span>
          <img src="/Images/LOGO A PROPERTIES.svg" alt="aProperties" className="client-logo" />
        </motion.div>

        <motion.h1 variants={itemVariants} className="hero-title">
          Transformamos tu negocio inmobiliario con{' '}
          <span className="gradient-text">Inteligencia Artificial</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="hero-subtitle">
          Automatización inteligente de PDFs y gestión avanzada de leads con IA
        </motion.p>

        <motion.div variants={itemVariants} className="hero-features">
          <div className="feature-card">
            <FaRocket className="feature-icon" />
            <h3>Automatización</h3>
            <p>PDFs profesionales en segundos</p>
          </div>
          <div className="feature-card">
            <FaBrain className="feature-icon" />
            <h3>IA Avanzada</h3>
            <p>Agente inteligente 24/7</p>
          </div>
          <div className="feature-card">
            <FaChartLine className="feature-icon" />
            <h3>Escalabilidad</h3>
            <p>Gestión ilimitada de leads</p>
          </div>
        </motion.div>

        <motion.button
          variants={itemVariants}
          className="cta-button primary"
          onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Descubre cómo podemos ayudarte
        </motion.button>
      </motion.div>

      <div className="scroll-indicator">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          ↓
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

