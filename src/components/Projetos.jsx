import './Projetos.css'

function Projetos() {
  const projetos = [
    {
      image: '/rede-fibra-optica.png',
      title: 'Rede de Fibra Óptica',
      description: 'Implantação completa de rede FTTH com alta disponibilidade e performance para ambientes corporativos.'
    },
    {
      image: '/wi-fi.png',
      title: 'Wi-Fi Empresarial',
      description: 'Estruturação de rede Wi-Fi profissional com cobertura total e controle de acesso.'
    },
    {
      image: '/rede-estruturada.png',
      title: 'Rede Estruturada',
      description: 'Organização e certificação de cabeamento estruturado seguindo padrões técnicos.'
    }
  ]

  return (
    <section className="projetos-section" id="projetos">
      <div className="interface">
        <h2 className="title">Nossos <span>Projetos</span></h2>

        <div className="projetos-container">
          {projetos.map((projeto, index) => (
            <div key={index} className="projeto-card">
              <div className="projeto-img">
                <img src={projeto.image} alt={projeto.title} />
              </div>
              <div className="projeto-info">
                <h3>{projeto.title}</h3>
                <p>{projeto.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projetos
