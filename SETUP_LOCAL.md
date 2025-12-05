# Guia de Setup Local - Xurrasco Website

## Pré-requisitos
- Node.js versão 18+ instalado ([Download aqui](https://nodejs.org/))
- Git instalado (opcional, mas recomendado)
- VS Code como editor

## Passos para Setup

### 1. Instalar Dependências
Abra o terminal na raiz do projeto e execute:
\`\`\`bash
npm install
\`\`\`
Isso vai instalar todas as dependências do projeto (React, Next.js, Tailwind, etc).

### 2. Executar em Modo Desenvolvimento
Após a instalação, execute:
\`\`\`bash
npm run dev
\`\`\`

### 3. Acessar o Site
Abra seu navegador e acesse:
\`\`\`
http://localhost:3000
\`\`\`

## Comandos Úteis

- **Desenvolvimento**: \`npm run dev\` - Inicia servidor local com hot reload
- **Build**: \`npm run build\` - Compila o projeto para produção
- **Produção**: \`npm start\` - Inicia o servidor em modo produção

## Solução de Problemas

### Erro "Não é possível localizar o módulo 'react'"
**Solução**: Execute \`npm install\` novamente

### Porta 3000 já está em uso
**Solução**: Execute \`npm run dev -- -p 3001\` para usar porta 3001

### Cache do TypeScript desatualizado
**Solução**: Delete a pasta \`.next\` e execute \`npm run dev\` novamente

## Deploy

Veja o arquivo \`DEPLOY.md\` para instruções de como fazer deploy em Vercel, Netlify ou outra plataforma.
