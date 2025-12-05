# Xurrasco - Website Informativo Premium

Site profissional e responsivo para Xurrasco - Espetinhos Artesanais na Brasa.

## Características

✅ **Design Premium**: Paleta de cores Preto, Vermelho e Branco
✅ **Totalmente Responsivo**: Funciona perfeitamente em Desktop, Tablet e Mobile
✅ **Otimizado para SEO**: Metadados, Open Graph e estrutura semântica
✅ **Performance**: Imagens otimizadas e código limpo
✅ **Componentes Reutilizáveis**: Arquitetura modular e escalável

## Seções do Site

- **Header**: Navegação com logo e menu responsivo
- **Hero**: Vídeo de fundo com chamada para ação
- **Sobre**: História e valores da marca
- **Produtos**: Catálogo de espetinhos com imagens
- **Processo**: Como funciona o serviço
- **Galeria**: Portfolio visual do trabalho
- **Depoimentos**: Avaliações de clientes
- **Contato**: Formulário e informações
- **Footer**: Links e redes sociais

## Como Usar Localmente

### 1. Pré-requisitos
- Node.js 18+ instalado
- npm, yarn ou pnpm

### 2. Instalação

\`\`\`bash
# Clone o repositório ou extraia os arquivos
cd xurrasco-website

# Instale as dependências
npm install
# ou
yarn install
# ou
pnpm install
\`\`\`

### 3. Desenvolvimento Local

\`\`\`bash
# Inicie o servidor de desenvolvimento
npm run dev
# ou
yarn dev
# ou
pnpm dev
\`\`\`

Acesse `http://localhost:3000` no seu navegador.

### 4. Build para Produção

\`\`\`bash
npm run build
npm run start
\`\`\`

## Deploy na Vercel (Recomendado)

A forma mais fácil de fazer deploy é usar a Vercel:

1. **Envie para GitHub**
   - Crie um repositório no GitHub
   - Faça push do código para main/master branch

2. **Conecte na Vercel**
   - Acesse https://vercel.com
   - Clique em "New Project"
   - Selecione seu repositório do GitHub
   - Clique em Deploy

3. **Pronto!** Seu site estará online em poucos segundos

### Deploy em Outras Plataformas

**Netlify:**
- Conecte seu repositório GitHub
- Build command: `npm run build`
- Publish directory: `.next`

**Railway:**
- Conecte seu repositório GitHub
- A plataforma detectará automaticamente Next.js

**AWS/Azure/Google Cloud:**
- Consulte a documentação Next.js para deployment

## Estrutura de Pastas

\`\`\`
xurrasco-website/
├── app/
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página inicial
│   └── globals.css        # Estilos globais
├── components/
│   ├── header.tsx         # Cabeçalho/Navegação
│   ├── hero.tsx           # Seção hero
│   ├── about.tsx          # Seção sobre
│   ├── products.tsx       # Produtos/Cardápio
│   ├── process.tsx        # Processo de funcionamento
│   ├── gallery.tsx        # Galeria de fotos
│   ├── testimonials.tsx   # Depoimentos
│   ├── contact.tsx        # Contato
│   └── footer.tsx         # Rodapé
├── public/
│   ├── images/            # Logo e vídeos
│   └── *.jpg              # Fotos dos produtos
├── package.json           # Dependências
└── next.config.mjs        # Configuração Next.js
\`\`\`

## Personalizações

### Alterar Cores
Edite as cores em `app/globals.css`:
- Vermelho primário: `#DC3545` (ou `#FF0000`)
- Preto: `#000000` ou `#1a1a1a`
- Branco: `#FFFFFF`

### Adicionar Conteúdo
- **Textos**: Edite os componentes em `/components`
- **Imagens**: Coloque em `/public` e importe
- **Vídeos**: Coloque em `/public/videos` e referencie

### Links de Contato
- **WhatsApp**: Atualize o link em `components/contact.tsx`
- **Email**: Configure em `components/footer.tsx`
- **Redes Sociais**: Edite os ícones no footer

## Tecnologias Usadas

- **Next.js 16**: Framework React moderno
- **TypeScript**: Tipagem estática
- **Tailwind CSS v4**: Estilização
- **Shadcn/ui**: Componentes prontos
- **React 19.2**: Interface de usuário

## Performance & SEO

- Imagens otimizadas automaticamente
- Metadados estruturados
- Open Graph configurado
- Mobile-first design
- Código limpo e semântico

## Suporte & Documentação

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Shadcn/ui](https://ui.shadcn.com)

## Licença

Este projeto é de uso livre. Personalize conforme necessário!

---

**Desenvolvido com ❤️ para Xurrasco**
