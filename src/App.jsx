import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import AboutNextGent from './components/AboutNextGent'
import ARetailSolution from './components/ARetailSolution'
import APropertiesSolution from './components/APropertiesSolution'
import Benefits from './components/Benefits'
import TechStack from './components/TechStack'
import CallToAction from './components/CallToAction'
import Navigation from './components/Navigation'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)

      // Detectar sección activa
      const sections = document.querySelectorAll('section[id]')
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100
        const sectionBottom = sectionTop + section.offsetHeight
        if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
          setActiveSection(section.id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      {/* Barra de progreso */}
      <motion.div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navigation activeSection={activeSection} />

      <main>
        <Hero />
        <AboutNextGent />
        <ARetailSolution />
        <APropertiesSolution />
        <Benefits />
        <TechStack />
        <CallToAction />
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img src="/Images/LOGO BLANCO nexgent.png" alt="NextGent" />
          </div>
          <p>© 2025 NextGent - Agencia de Inteligencia Artificial</p>
          <p className="footer-tagline">Transformando negocios con IA</p>
        </div>
      </footer>
    </div>
  )
}

export default App

