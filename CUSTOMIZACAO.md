# Guia Rápido de Customização - Pratique+ Enfermagem

## 🚀 Comece Aqui

### 1. **Alterar o Link da Hotmart** (OBRIGATÓRIO)

Abra o arquivo: `src/utils/links.js`

Encontre a linha:
```javascript
export const HOTMART_URL = 'https://SEU-LINK-HOTMART-AQUI'
```

Substitua por seu link real:
```javascript
export const HOTMART_URL = 'https://hotmart.com/seu-link-aqui'
```

### 2. **Customizar Cores**

Abra: `src/styles/global.css`

Na seção `:root`, edite as variáveis:
```css
:root {
  --color-primary: #8B5A8E;        /* Roxo principal */
  --color-secondary: #5DBBA3;      /* Verde água */
  --color-accent: #E91E63;         /* Rosa/Pink */
  /* ... mais cores ... */
}
```

### 3. **Alterar Textos e Conteúdo**

**Header:** `src/components/Header.jsx`
- Links de navegação
- Texto dos botões

**Hero Section:** `src/components/HeroSection.jsx`
- Título principal
- Subtítulo

**Cards:** `src/components/CardsSection.jsx`
- Títulos dos cards
- Descrições

**Footer:** `src/components/Footer.jsx`
- Endereço, email
- Links de contato

### 4. **Adicionar Logo Personalizado**

No Header (`src/components/Header.jsx`), substitua o SVG logo por:
```jsx
<img src="/seu-logo.svg" alt="Logo" className="logo-image" />
```

E adicione CSS em `src/styles/Header.css`:
```css
.logo-image {
  height: 50px;
  width: auto;
}
```

### 5. **Adicionar Imagens Reais**

1. Coloque suas imagens em `src/assets/images-temp/`
2. Importe nos componentes:
```jsx
import heroImage from '../assets/images-temp/hero.png'

// No JSX:
<img src={heroImage} alt="Descrição da imagem" />
```

### 6. **Customizar o Favicon**

Edite `index.html`:
```html
<link rel="icon" href="/seu-favicon.ico" />
```

### 7. **Meta Tags para SEO**

Edite `index.html`:
```html
<meta name="description" content="Sua descrição do site">
<meta name="keywords" content="enfermagem, dicas, cursos">
<meta property="og:title" content="Pratique+ Enfermagem">
<meta property="og:description" content="Sua descrição">
```

## 🎨 Paleta de Cores Sugerida (Pastel)

```
Roxo Principal:    #8B5A8E
Verde Água:        #5DBBA3
Rosa/Pink:         #E91E63
Bege Claro:        #F5EDE0
Roxo Claro:        #E8D4F0
Verde Claro:       #E8F2ED
```

## 📱 Testar Responsividade

1. Abra a aplicação em desenvolvimento: `npm run dev`
2. Pressione `F12` para abrir Developer Tools
3. Use `Ctrl+Shift+M` para ativar modo responsivo
4. Teste em:
   - Desktop (1200px+)
   - Tablet (768px)
   - Mobile (375px)

## 🔄 Estrutura de Componentes

```
App
├── Header
│   └── (Menu + Botões)
├── main
│   ├── HeroSection
│   ├── CardsSection
│   ├── CoursesSection
│   └── CTASection
└── Footer
```

## 📦 Build para Produção

```bash
npm run build
```

A pasta `dist/` contém seu site otimizado para deploy.

## 🚀 Deploy Rápido

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Vercel
```bash
npm install -g vercel
vercel
```

## ✅ Checklist de Customização

- [ ] Link Hotmart atualizado em `src/utils/links.js`
- [ ] Cores customizadas em `src/styles/global.css`
- [ ] Textos atualizados em componentes
- [ ] Logo personalizado adicionado
- [ ] Imagens reais incluídas
- [ ] Meta tags atualizadas em `index.html`
- [ ] Favicon configurado
- [ ] Testado em mobile/tablet/desktop
- [ ] Build realizado (`npm run build`)
- [ ] Deploy realizado (Netlify/Vercel/Cloudflare)

## 🆘 Precisa de Ajuda?

- Documentação Vite: https://vitejs.dev/
- Documentação React: https://react.dev/
- CSS Grid/Flexbox: https://css-tricks.com/

---

**Desenvolvido para profissionais de saúde!** 💚
