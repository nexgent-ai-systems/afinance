import { motion } from 'framer-motion'
import { 
  FaRocket, 
  FaDollarSign, 
  FaChartLine, 
  FaUserCheck,
  FaClock,
  FaShieldAlt,
  FaHandshake,
  FaAward
} from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

const Benefits = () => {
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
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  const benefits = [
    {
      icon: <FaClock />,
      title: 'Ahorro de Tiempo',
      description: 'Reduce el tiempo de gestión administrativa hasta un 95%',
      color: '#FF6B6B',
    },
    {
      icon: <FaDollarSign />,
      title: 'Reducción de Costes',
      description: 'Optimiza recursos y reduce costes operativos significativamente',
      color: '#4ECDC4',
    },
    {
      icon: <FaChartLine />,
      title: 'Escalabilidad',
      description: 'Gestiona volúmenes ilimitados sin aumentar personal',
      color: '#95E1D3',
    },
    {
      icon: <FaUserCheck />,
      title: 'Mejor Experiencia',
      description: 'Respuestas rápidas y precisas mejoran la satisfacción del cliente',
      color: '#F38181',
    },
    {
      icon: <FaRocket />,
      title: 'Mayor Productividad',
      description: 'Tu equipo se enfoca en tareas de alto valor',
      color: '#AA96DA',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Seguridad Garantizada',
      description: 'Datos protegidos con los más altos estándares de seguridad',
      color: '#FCBAD3',
    },
    {
      icon: <FaHandshake />,
      title: 'Integración Total',
      description: 'Se integra perfectamente con tus sistemas actuales',
      color: '#FFFFD2',
    },
    {
      icon: <FaAward />,
      title: 'Calidad Consistente',
      description: 'Mantén la excelencia en cada interacción y documento',
      color: '#A8D8EA',
    },
  ]

  return (
    <section id="benefits" className="benefits-section">
      <motion.div
        ref={ref}
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2>Beneficios de Implementar IA en tu Negocio</h2>
          <p className="section-subtitle">
            Transformación real con resultados medibles
          </p>
        </motion.div>

        <motion.div className="benefits-grid" variants={containerVariants}>
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index} 
              className="benefit-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="benefit-icon" style={{ color: benefit.color }}>
                {benefit.icon}
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="roi-section" variants={itemVariants}>
          <h3>Retorno de Inversión</h3>
          <div className="roi-grid">
            <div className="roi-card">
              <div className="roi-icon"><FaClock /></div>
              <div className="roi-value">200+</div>
              <div className="roi-label">Horas ahorradas/mes</div>
            </div>
            <div className="roi-card">
              <div className="roi-icon"><FaChartLine /></div>
              <div className="roi-value">3x</div>
              <div className="roi-label">Aumento en conversión</div>
            </div>
            <div className="roi-card">
              <div className="roi-icon"><FaDollarSign /></div>
              <div className="roi-value">-70%</div>
              <div className="roi-label">Costes administrativos</div>
            </div>
            <div className="roi-card">
              <div className="roi-icon"><FaAward /></div>
              <div className="roi-value">98%</div>
              <div className="roi-label">Satisfacción cliente</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Benefits

