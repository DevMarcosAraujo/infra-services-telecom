import './WhatsAppButton.css'

function WhatsAppButton() {
  const handleClick = () => {
    const whatsappNumber = '5511999999999' // Substitua pelo número real
    const message = 'Olá! Gostaria de mais informações sobre seus serviços.'
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <button className="whatsapp-float" onClick={handleClick} aria-label="Contato via WhatsApp">
      <svg viewBox="0 0 32 32" fill="currentColor">
        <path d="M16 0C7.164 0 0 7.164 0 16c0 2.777.711 5.391 1.961 7.664L.057 31.93l8.508-2.215A15.935 15.935 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm9.344 22.664c-.391 1.098-2.293 2.012-3.156 2.145-.863.133-1.582.391-5.348-.957-4.773-1.711-7.871-6.527-8.109-6.824-.238-.297-1.934-2.578-1.934-4.914 0-2.336 1.223-3.484 1.656-3.957.434-.473.945-.59 1.262-.59.316 0 .633.004.91.016.293.014.684-.109 1.07.816.394.945 1.344 3.281 1.461 3.52.117.238.195.516.039.813-.156.297-.234.484-.469.742-.234.258-.492.578-.703.777-.234.219-.477.457-.203.898.273.438 1.219 2.012 2.617 3.258 1.797 1.605 3.312 2.102 3.785 2.34.473.238.75.203 1.027-.117.273-.32 1.172-1.363 1.484-1.832.313-.469.625-.391 1.055-.234.43.156 2.742 1.293 3.215 1.527.473.234.785.352.898.547.113.195.113 1.133-.277 2.23z"/>
      </svg>
    </button>
  )
}

export default WhatsAppButton
