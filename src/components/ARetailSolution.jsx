import { motion } from 'framer-motion'
import { 
  FaFilePdf, 
  FaMagic, 
  FaClock, 
  FaCheckCircle,
  FaEdit,
  FaDownload,
  FaTimesCircle,
  FaArrowRight
} from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

const ARetailSolution = () => {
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

  const features = [
    {
      icon: <FaEdit />,
      title: 'Formulario Intuitivo',
      description: 'Interfaz simple donde introduces todos los datos del local comercial',
    },
    {
      icon: <FaMagic />,
      title: 'Generación Automática',
      description: 'El sistema crea el PDF profesional instantáneamente',
    },
    {
      icon: <FaCheckCircle />,
      title: 'Diseño Corporativo',
      description: 'Mantiene tu identidad visual y formato profesional',
    },
    {
      icon: <FaDownload />,
      title: 'Descarga Inmediata',
      description: 'PDFs listos para enviar a tus clientes en segundos',
    },
  ]

  return (
    <section id="aretail" className="solution-section aretail-section">
      <motion.div
        ref={ref}
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <img src="/Images/LOGO A RETAIL.svg" alt="aRetail" className="section-logo-large" />
          <h2>Solución para aRetail</h2>
          <div className="solution-badge">
            <FaFilePdf />
            <span>Generación Automática de PDFs</span>
          </div>
        </motion.div>

        <motion.div className="problem-solution" variants={itemVariants}>
          <div className="problem-box">
            <h3><FaTimesCircle style={{ marginRight: '10px', verticalAlign: 'middle' }} />Situación Actual</h3>
            <ul>
              <li>Creación manual de PDFs para cada local comercial</li>
              <li>Tiempo invertido en diseño y formato</li>
              <li>Posibles errores humanos en la información</li>
              <li>Proceso lento y repetitivo</li>
            </ul>
          </div>

          <div className="arrow-divider"><FaArrowRight /></div>

          <div className="solution-box">
            <h3><FaCheckCircle style={{ marginRight: '10px', verticalAlign: 'middle' }} />Con NextGent</h3>
            <ul>
              <li>PDFs generados automáticamente en segundos</li>
              <li>Ahorro de tiempo del 95%</li>
              <li>Información siempre precisa y actualizada</li>
              <li>Escalabilidad ilimitada</li>
            </ul>
          </div>
        </motion.div>

        <motion.div className="features-grid" variants={containerVariants}>
          {features.map((feature, index) => (
            <motion.div key={index} className="feature-box" variants={itemVariants}>
              <div className="feature-icon-large">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="demo-preview" variants={itemVariants}>
          <div className="demo-header">
            <FaClock />
            <h3>Proceso de 3 Pasos</h3>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h4>Introduce los datos</h4>
              <p>Dirección, superficie, precio, características...</p>
            </div>
            <div className="step-arrow"><FaArrowRight /></div>
            <div className="step">
              <div className="step-number">2</div>
              <h4>Sistema genera el PDF</h4>
              <p>Con tu diseño corporativo y branding</p>
            </div>
            <div className="step-arrow"><FaArrowRight /></div>
            <div className="step">
              <div className="step-number">3</div>
              <h4>Descarga y envía</h4>
              <p>PDF listo para presentar al cliente</p>
            </div>
          </div>
        </motion.div>

        <motion.div className="tech-features" variants={itemVariants}>
          <h3>Características Técnicas</h3>
          <div className="tech-grid">
            <div className="tech-item">
              <span className="tech-label">Plantillas personalizables</span>
            </div>
            <div className="tech-item">
              <span className="tech-label">Múltiples formatos de salida</span>
            </div>
            <div className="tech-item">
              <span className="tech-label">Integración con tu sistema actual</span>
            </div>
            <div className="tech-item">
              <span className="tech-label">Histórico de documentos generados</span>
            </div>
            <div className="tech-item">
              <span className="tech-label">Carga masiva de propiedades</span>
            </div>
            <div className="tech-item">
              <span className="tech-label">Exportación automática por email</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default ARetailSolution

