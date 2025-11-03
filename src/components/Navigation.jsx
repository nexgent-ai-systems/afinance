import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const Navigation = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = [
    { id: 'hero', label: 'Inicio' },
    { id: 'about', label: 'NextGent' },
    { id: 'aretail', label: 'aRetail' },
    { id: 'aproperties', label: 'aProperties' },
    { id: 'benefits', label: 'Beneficios' },
    { id: 'contact', label: 'Contacto' },
  ]

  return (
    <motion.nav
      className={`navigation ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-content">
        <div className="nav-logo">
          <img src="/Images/LOGO BLANCO nexgent.png" alt="NextGent" />
        </div>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className={activeSection === item.id ? 'active' : ''}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  )
}

export default Navigation

