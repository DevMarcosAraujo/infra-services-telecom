import './Especialidades.css'

function Especialidades() {
  const especialidades = [
    {
      icon: '/rede-fibra-optica.png',
      title: 'Fibra Óptica',
      description: 'Implantação, manutenção e testes em redes de fibra óptica, garantindo alta performance e estabilidade.'
    },
    {
      icon: '/rede-estruturada.png',
      title: 'Redes Estruturadas',
      description: 'Planejamento e organização de redes cabeadas e wireless para ambientes residenciais e corporativos.'
    },
    {
      icon: '/wi-fi.png',
      title: 'Wi-Fi Profissional',
      description: 'Configuração e otimização de Wi-Fi para melhor cobertura, segurança e desempenho.'
    },
    {
      icon: '/CabeamentoEstruturado.jpg',
      title: 'Suporte Técnico',
      description: 'Atendimento especializado, diagnóstico rápido e soluções eficientes para manter sua conexão sempre ativa.'
    },
    {
      icon: '/cftv-seguranca.svg',
      title: 'CFTV e Segurança',
      description: 'Instalação e configuração de sistemas de monitoramento com câmeras de alta resolução e acesso remoto.'
    },
    {
      icon: '/servicos-eletricos.svg',
      title: 'Serviços Elétricos',
      description: 'Instalações elétricas especializadas para infraestrutura de telecomunicações e redes.'
    }
  ]

  return (
    <section className="especialidades-section" id="especialidade">
      <div className="interface">
        <h2 className="title">Nossas <span>Especialidades</span></h2>

        <div className="especialidades-container">
          {especialidades.map((esp, index) => (
            <div key={index} className="especialidade">
              <img src={esp.icon} alt={esp.title} />
              <h3>{esp.title}</h3>
              <p>{esp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Especialidades
