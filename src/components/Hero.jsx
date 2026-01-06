import './Hero.css'

function Hero() {
  return (
    <section className="hero-section" id="inicio">
      <div className="interface hero-flex">
        <div className="hero-text">
          <h1>Conectando você ao futuro</h1>
          <p>
            Soluções em telecomunicações com performance,
            estabilidade e suporte de qualidade.
          </p>
          <a href="#contato" className="btn-hero">Saiba mais</a>
        </div>

        <div className="hero-image">
          <img src="/rede-estruturada.png" alt="Internet rápida" />
        </div>
      </div>
    </section>
  )
}

export default Hero
