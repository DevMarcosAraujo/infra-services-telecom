# Site Cabo Telecom - React + Vite

## Site Modernizado com React

Este é o novo site da Cabo Telecom, migrado para React + Vite com design moderno e responsivo.

## Recursos Implementados

### Design Moderno
- Gradientes animados no background (cores escuras modernas)
- Efeito de partículas/estrelas no fundo
- Animações suaves em todos os elementos
- Cores vibrantes com efeitos de brilho (cyan, roxo, azul)

### Funcionalidades
- **Navegação responsiva** com menu mobile
- **Seção Hero** com animações de entrada
- **Formulário de Orçamento** na seção Telecom que envia para WhatsApp
- **Botão Flutuante do WhatsApp** no canto inferior esquerdo
- **Cards de Especialidades** com efeito hover 3D
- **Galeria de Projetos** com overlay de informações
- **100% Responsivo** para mobile, tablet e desktop

### Animações CSS
- Gradiente de fundo animado
- Efeito de flutuação nas imagens
- Transições suaves em hover
- Efeito de pulso no botão WhatsApp
- Divisor de luz pulsante
- Efeito de brilho nos cartões

## Comandos

### Desenvolvimento
```bash
npm run dev
```
Acesse: http://localhost:5173

### Build para Produção
```bash
npm run build
```
Os arquivos otimizados estarão na pasta `dist/`

### Preview da Build
```bash
npm run preview
```

## Estrutura do Projeto

```
Kleber/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Cabeçalho com menu
│   │   ├── Header.css
│   │   ├── Hero.jsx             # Seção principal
│   │   ├── Hero.css
│   │   ├── TelecomSection.jsx   # Serviços + Formulário
│   │   ├── TelecomSection.css
│   │   ├── Especialidades.jsx   # Cards de especialidades
│   │   ├── Especialidades.css
│   │   ├── Projetos.jsx         # Galeria de projetos
│   │   ├── Projetos.css
│   │   ├── WhatsAppButton.jsx   # Botão flutuante
│   │   └── WhatsAppButton.css
│   ├── App.jsx                  # Componente principal
│   ├── App.css                  # Estilos globais
│   ├── main.jsx                 # Entry point
│   └── index.css                # Reset CSS
├── public/                      # Arquivos estáticos (imagens)
├── old-site/                    # Backup do site antigo HTML/CSS/JS
├── img/                         # Imagens originais (backup)
├── package.json
├── vite.config.js
└── INSTRUCOES.md
```

## Configurações Importantes

### Número do WhatsApp
Edite o número do WhatsApp nos arquivos:
- `src/components/TelecomSection.jsx` (linha 23)
- `src/components/WhatsAppButton.jsx` (linha 5)

Altere de `'5511999999999'` para o número real no formato internacional.

### Cores do Tema
As principais cores usadas:
- **Cyan/Azul**: `#00d4ff`
- **Roxo**: `#667eea` e `#764ba2`
- **Verde WhatsApp**: `#25d366`
- **Background**: Gradientes de `#0a0a0a` a `#0f3460`

## Tecnologias

- React 18
- Vite 7
- CSS3 (animações e gradientes)
- JavaScript ES6+

## Mobile First

O site foi desenvolvido com abordagem mobile-first:
- Menu hambúrguer responsivo
- Layout adaptável para todas as telas
- Touch-friendly (botões e links grandes)
- Imagens otimizadas

## Arquivos Antigos

Os arquivos do site antigo (HTML/CSS/JS puro) foram movidos para a pasta `old-site/` como backup.

## Próximos Passos Sugeridos

1. Adicionar analytics (Google Analytics)
2. Implementar SEO (react-helmet)
3. Adicionar mais páginas (Sobre, Contato)
4. Integrar com backend para salvar orçamentos
5. Adicionar lazy loading de imagens
6. Implementar PWA (Progressive Web App)

## Suporte

Para dúvidas ou problemas, abra uma issue no repositório.
