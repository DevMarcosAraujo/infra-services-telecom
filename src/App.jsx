import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import InternetPlans from './components/InternetPlans'
import TelecomSection from './components/TelecomSection'
import Especialidades from './components/Especialidades'
import Projetos from './components/Projetos'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <Header scrolled={scrolled} />
      <Hero />
      <InternetPlans />
      <TelecomSection />
      <Especialidades />
      <Projetos />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  )
}

export default App
