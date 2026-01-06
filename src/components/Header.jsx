import { useState } from 'react'
import './Header.css'

function Header({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="interface">
        <div className="logo">
          <a href="#">
            <img src="/Logomarca_Cabo_Telecom.png" alt="Logo" />
          </a>
        </div>

        <nav className="menu-desktop">
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#planos">Planos</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#especialidade">Especialidade</a></li>
            <li><a href="#projetos">Projetos</a></li>
          </ul>
        </nav>

        <div className="btn-contato">
          <a href="#contato"><button>Contato</button></a>
        </div>

        <div className="btn-menu-mobile" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className={`overlay-menu ${menuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
      <button className="btn-close" onClick={closeMenu}>✕</button>

      <nav className={`menu-mobile ${menuOpen ? 'active' : ''}`}>
        <ul>
          <li><a href="#inicio" onClick={closeMenu}>Inicio</a></li>
          <li><a href="#planos" onClick={closeMenu}>Planos</a></li>
          <li><a href="#sobre" onClick={closeMenu}>Sobre</a></li>
          <li><a href="#especialidade" onClick={closeMenu}>Especialidade</a></li>
          <li><a href="#projetos" onClick={closeMenu}>Projetos</a></li>
          <li><a href="#contato" onClick={closeMenu}>Contato</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
