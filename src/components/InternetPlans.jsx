import './InternetPlans.css'

function InternetPlans() {
  const plans = [
    {
      name: 'Básico',
      speed: '120',
      price: '99,99',
      features: [
        'Kit de Instalação a Combinar',
        'Wi-Fi Incluso',
        'Suporte 24h',
        'Sem Fidelidade'
      ],
      popular: false,
      icon: '🌐'
    },
    {
      name: 'Família',
      speed: '150',
      price: '119,99',
      features: [
        'Kit de Instalação a Combinar',
        'Wi-Fi Turbinado',
        'Suporte Prioritário 24h',
        'Sem Fidelidade',
        'IP Fixo Opcional'
      ],
      popular: true,
      icon: '🚀'
    },
    {
      name: 'Ultra',
      speed: '300',
      price: '179,90',
      features: [
        'Kit de Instalação a Combinar',
        'Wi-Fi 6 Premium',
        'Suporte VIP 24h',
        'Sem Fidelidade',
        'IP Fixo Incluso',
        'Repetidor Extra'
      ],
      popular: false,
      icon: '⚡'
    }
  ]

  const handleWhatsApp = (planName, speed) => {
    const whatsappNumber = '5511999999999' // Substitua pelo número real
    const text = `Olá! Tenho interesse no plano ${planName} de ${speed} Mega. Gostaria de mais informações!`
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  return (
    <section className="internet-plans-section" id="planos">
      <div className="interface">
        <div className="plans-header">
          <span className="plans-tag">Internet Rural de Alta Velocidade</span>
          <h2 className="plans-title">
            Conecte-se sem Limites
            <span className="gradient-text"> na Zona Rural</span>
          </h2>
          <p className="plans-subtitle">
            Planos de internet via rádio e fibra óptica para levar conexão de qualidade até você
          </p>
        </div>

        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`plan-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Mais Popular</div>}

              <div className="plan-icon">{plan.icon}</div>

              <h3 className="plan-name">{plan.name}</h3>

              <div className="plan-speed">
                <span className="speed-number">{plan.speed}</span>
                <span className="speed-unit">Mega</span>
              </div>

              <div className="plan-price">
                <span className="currency">R$</span>
                <span className="price-number">{plan.price}</span>
                <span className="period">/mês</span>
              </div>

              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className="plan-button"
                onClick={() => handleWhatsApp(plan.name, plan.speed)}
              >
                Assinar Agora
              </button>
            </div>
          ))}
        </div>

        <div className="plans-info">
          <div className="info-card">
            <div className="info-icon">📡</div>
            <h4>Cobertura Rural</h4>
            <p>Tecnologia via rádio e fibra para áreas rurais</p>
          </div>
          <div className="info-card">
            <div className="info-icon">⚙️</div>
            <h4>Instalação Rápida</h4>
            <p>Equipamentos profissionais instalados em até 48h</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🛡️</div>
            <h4>Estabilidade</h4>
            <p>Conexão estável mesmo em dias de chuva</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InternetPlans
