import { useState } from 'react'
import './TelecomSection.css'

function TelecomSection() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    servico: '',
    mensagem: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { nome, telefone, servico, mensagem } = formData
    const whatsappNumber = '5511999999999' // Substitua pelo número real
    const text = `Olá! Meu nome é ${nome}. Telefone: ${telefone}. Serviço: ${servico}. Mensagem: ${mensagem}`
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  return (
    <section className="telecom-light-section" id="sobre">
      <div className="interface telecom-light-container">
        <div className="telecom-item">
          <img src="/CabeamentoEstruturado.jpg" alt="Infraestrutura de Rede" />
          <h3>Infraestrutura de Redes</h3>
          <p>
            Implantação e manutenção de redes estruturadas, garantindo
            estabilidade, segurança e alto desempenho para residências
            e empresas.
          </p>
        </div>

        <div className="telecom-light-divider"></div>

        <div className="telecom-item">
          <img src="/wi-fi.png" alt="Suporte Técnico Telecom" />
          <h3>Suporte Técnico Especializado</h3>
          <p>
            Atendimento técnico ágil e eficiente, com monitoramento,
            diagnóstico e soluções rápidas para manter sua conexão
            sempre ativa.
          </p>
        </div>
      </div>

      <div className="orcamento-section">
        <div className="interface">
          <h2>Solicite um Orçamento</h2>
          <form onSubmit={handleSubmit} className="orcamento-form">
            <div className="form-group">
              <input
                type="text"
                name="nome"
                placeholder="Seu nome"
                value={formData.nome}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                name="telefone"
                placeholder="Seu telefone"
                value={formData.telefone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Seu email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <select
                name="servico"
                value={formData.servico}
                onChange={handleChange}
                required
              >
                <option value="">Selecione o serviço</option>
                <option value="Construção FTTH">Construção FTTH</option>
                <option value="Criação de Projetos">Criação de Projetos</option>
                <option value="Vendas de Planos Rurais">Vendas de Planos Rurais</option>
                <option value="CFTV">CFTV (Circuito Fechado de TV)</option>
                <option value="Implantação de Postes">Implantação de Postes</option>
                <option value="Serviços Elétricos">Serviços Elétricos</option>
                <option value="Automação">Automação</option>
                <option value="Fibra Óptica">Fibra Óptica</option>
                <option value="Redes Estruturadas">Redes Estruturadas</option>
                <option value="Wi-Fi Profissional">Wi-Fi Profissional</option>
                <option value="Suporte Técnico">Suporte Técnico</option>
                <option value="Outros">Outros</option>
              </select>
            </div>
            <div className="form-group">
              <textarea
                name="mensagem"
                placeholder="Descreva seu projeto"
                value={formData.mensagem}
                onChange={handleChange}
                rows="4"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-submit">Enviar Orçamento</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default TelecomSection
