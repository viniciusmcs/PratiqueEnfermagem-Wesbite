# Pratique+ Enfermagem - Landing Page

Uma landing page moderna e responsiva para educação e conteúdo em enfermagem, construída com **React** e **Vite**.

## 📋 Conteúdo

- [Características](#características)
- [Instalação](#instalação)
- [Como Usar](#como-usar)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Configuração do Hotmart](#configuração-do-hotmart)
- [Responsividade](#responsividade)
- [Acessibilidade](#acessibilidade)
- [Segurança](#segurança)
- [Performance](#performance)
- [Build](#build)
- [Deploy](#deploy)

## ✨ Características

- ✅ **React 18** com componentes funcionais
- ✅ **Vite** para desenvolvimento rápido e build otimizado
- ✅ **100% Responsivo** - Desktop, Tablet e Mobile
- ✅ **Menu Mobile com Hamburger** com animações
- ✅ **Acessibilidade WCAG** - aria-labels, navegação por teclado
- ✅ **Otimizado para Performance** - Lazy loading, imagens otimizadas
- ✅ **Segurança** - Sem dangerouslySetInnerHTML, sanitização básica
- ✅ **SEO Ready** - Meta tags, estrutura semântica
- ✅ **Paleta Pastel** - Cores agradáveis e profissionais

## 🚀 Instalação

### Pré-requisitos
- Node.js 16+ 
- npm ou yarn

### Passos

1. **Clone ou extraia o projeto:**
```bash
cd pratiqueEnfermagem
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

O site abrirá automaticamente em `http://localhost:5173/`

## 📖 Como Usar

### Alterar o Link da Hotmart

O link da Hotmart está centralizado em um único arquivo para facilitar atualizações:

**Arquivo:** `src/utils/links.js`

```javascript
export const HOTMART_URL = 'https://SEU-LINK-HOTMART-AQUI'
```

Substitua `https://SEU-LINK-HOTMART-AQUI` pelo seu link real da Hotmart. Isso atualizará automaticamente em:
- Botão "Veja nosso curso" no Header
- Botão principal na Hero Section
- Botões "Ver Mais" em todos os cards
- Botão na seção de CTA

### Alterar Imagens Temporárias

As imagens SVG estão embutidas nos componentes:

- **Hero Section:** `src/components/HeroSection.jsx`
- **Card Icons:** Emojis em `src/components/CardsSection.jsx`
- **Course Icons:** Emojis em `src/components/CoursesSection.jsx`

Para substituir por imagens reais:

1. Coloque suas imagens em `src/assets/images-temp/`
2. Importe-as nos componentes:
```jsx
import heroImage from '../assets/images-temp/hero.png'

// Depois, use:
<img src={heroImage} alt="Descrição" />
```

### Customizar Cores

As cores estão definidas em `src/styles/global.css`:

```css
:root {
  --color-primary: #8B5A8E;
  --color-secondary: #5DBBA3;
  --color-accent: #E91E63;
  /* ... outras cores ... */
}
```

### Alterar Conteúdo de Texto

Edite os componentes diretamente:
- Header: `src/components/Header.jsx`
- Hero: `src/components/HeroSection.jsx`
- Cards: `src/components/CardsSection.jsx`
- Cursos: `src/components/CoursesSection.jsx`
- CTA: `src/components/CTASection.jsx`
- Footer: `src/components/Footer.jsx`

## 📁 Estrutura de Pastas

```
pratiqueEnfermagem/
├── public/
│   └── _headers              # Headers de segurança
├── src/
│   ├── assets/
│   │   └── images-temp/     # Imagens temporárias
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── HeroSection.jsx
│   │   ├── CardsSection.jsx
│   │   ├── CoursesSection.jsx
│   │   ├── CTASection.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   ├── global.css
│   │   ├── App.css
│   │   ├── Header.css
│   │   ├── HeroSection.css
│   │   ├── CardsSection.css
│   │   ├── CoursesSection.css
│   │   ├── CTASection.css
│   │   └── Footer.css
│   ├── utils/
│   │   └── links.js         # Configuração de URLs
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🔗 Configuração do Hotmart

### 1. Gere seu link de afiliado/produto na Hotmart

Faça login em sua conta Hotmart e obtenha o link do seu curso/produto.

### 2. Adicione o link ao projeto

Edite `src/utils/links.js`:

```javascript
export const HOTMART_URL = 'https://hotmart.com/seu-link-aqui'
```

### 3. Teste o link

Clique em qualquer botão "Veja nosso curso" ou "Ver Mais" para confirmar que o link abre em uma nova aba.

## 📱 Responsividade

O site é 100% responsivo com breakpoints em:

- **Desktop:** 1200px+
- **Tablet:** 769px - 1199px
- **Mobile pequeno:** 481px - 768px
- **Mobile extra pequeno:** até 480px

Teste em diferentes tamanhos usando as ferramentas de desenvolvedor do navegador.

## ♿ Acessibilidade

Implementações de acessibilidade incluem:

- ✅ **Aria Labels** em botões
- ✅ **Navegação por Teclado** - Tab, Enter, Esc
- ✅ **Contraste de Cores** - WCAG AA ou superior
- ✅ **Semântica HTML** - main, header, footer, nav, section, article
- ✅ **Focus Indicators** - Visíveis para navegação por teclado
- ✅ **Suporte a Reduced Motion** - Para usuários com sensibilidade a movimento

### Testes de Acessibilidade

Use ferramentas como:
- **Axe DevTools** - Extensão do navegador
- **WAVE** - Web Accessibility Evaluation Tool
- **Lighthouse** - Auditoria nativa no Chrome

## 🔒 Segurança

O projeto implementa as seguintes práticas de segurança:

### 1. **Sem dangerouslySetInnerHTML**
```jsx
// ❌ NÃO FAZER
<div dangerouslySetInnerHTML={{__html: content}} />

// ✅ FAZER
<div>{content}</div>
```

### 2. **Links com noopener noreferrer**
```jsx
window.open(url, '_blank', 'noopener,noreferrer')
```

### 3. **Headers de Segurança** (`public/_headers`)

Para plataformas que suportam (Netlify, Vercel, Cloudflare):

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'self'; ...
```

### 4. **Deployment de Segurança**

**Netlify:**
- O arquivo `public/_headers` é automaticamente lido
- Nenhuma ação adicional necessária

**Vercel:**
- Use `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {"key": "X-Content-Type-Options", "value": "nosniff"}
      ]
    }
  ]
}
```

**Cloudflare Pages:**
- Configure via painel de controle ou arquivo `_headers`

## ⚡ Performance

### Otimizações Implementadas

- ✅ **Lazy Loading** - Componentes carregam sob demanda
- ✅ **Minificação** - Vite otimiza automaticamente
- ✅ **CSS Otimizado** - Sem duplicatas, bem estruturado
- ✅ **SVG Inline** - Imagens vetoriais embutidas (sem requisições HTTP)
- ✅ **Sem Dependências Pesadas** - Apenas React e React-DOM

### Dicas de Melhoria

1. **Adicionar Imagem Real do Hero**
   - Otimize com ferramentas como TinyPNG ou ImageOptim
   - Use formatos modernos como WebP

2. **Implementar Lazy Loading para Imagens**
   ```jsx
   <img loading="lazy" src={image} alt="Descrição" />
   ```

3. **Usar Imagens Responsivas**
   ```jsx
   <picture>
     <source srcSet="mobile.webp" media="(max-width: 480px)" />
     <img src="desktop.webp" alt="Descrição" />
   </picture>
   ```

## 🔨 Build

### Compilar para Produção

```bash
npm run build
```

Isso gera uma pasta `dist/` otimizada e pronta para deploy.

### Visualizar Build Localmente

```bash
npm run preview
```

## 🚀 Deploy

### Netlify

1. Conecte seu repositório ao Netlify
2. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Deploy automático a cada push

**Arquivo `netlify.toml` (opcional):**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Vercel

```bash
npm install -g vercel
vercel
```

### Cloudflare Pages

1. Conecte seu repositório
2. Configure:
   - **Framework:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`

## 📝 Meta Tags e SEO

O arquivo `index.html` já contém:

```html
<meta name="description" content="...">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#6B4C8A">
<title>Pratique+ Enfermagem - Dicas e Boas Práticas em Enfermagem</title>
```

Para melhorar SEO:

1. **Atualize a meta description:**
   ```html
   <meta name="description" content="Sua descrição breve e atrativa">
   ```

2. **Adicione Open Graph para redes sociais:**
   ```html
   <meta property="og:title" content="...">
   <meta property="og:description" content="...">
   <meta property="og:image" content="...">
   ```

3. **Adicione uma sitemap.xml e robots.txt** (para projetos maiores)

## 🎯 Scripts Disponíveis

```bash
# Desenvolvimento com hot reload
npm run dev

# Build otimizado para produção
npm run build

# Visualizar o build localmente
npm run preview
```

## 🐛 Troubleshooting

### Erro: "Cannot find module 'react'"
```bash
npm install react react-dom
```

### Erro: "@vitejs/plugin-react not found"
```bash
npm install -D @vitejs/plugin-react
```

### Menu mobile não funciona
Verifique se o JavaScript está ativado no navegador e inspecione o console para erros.

### Imagens não carregam
Certifique-se de que as imagens estão em `src/assets/images-temp/` e os caminhos estão corretos.

## 📞 Suporte

Se encontrar problemas:

1. Verifique o console do navegador (F12)
2. Consulte a documentação do [Vite](https://vitejs.dev/)
3. Consulte a documentação do [React](https://react.dev/)

## 📄 Licença

Este projeto é fornecido como está para fins educacionais e comerciais.

## 🎓 Próximos Passos

Para expandir este projeto:

1. ✅ Adicione análise com Google Analytics
2. ✅ Integre um formulário de contato
3. ✅ Crie um blog com conteúdo adicional
4. ✅ Implemente autenticação de usuário
5. ✅ Adicione suporte multi-idioma

---
