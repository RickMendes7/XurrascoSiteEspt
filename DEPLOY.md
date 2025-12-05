# Guia de Deploy - Xurrasco Website

## Opção 1: Vercel (RECOMENDADO - Mais Fácil)

### Passo 1: Prepare seu GitHub
\`\`\`bash
# 1. Inicialize git (se ainda não tiver)
git init

# 2. Adicione todos os arquivos
git add .

# 3. Faça o primeiro commit
git commit -m "Initial commit: Xurrasco website"

# 4. Crie um repositório no GitHub
# Acesse github.com e crie um novo repositório

# 5. Conecte e envie
git remote add origin https://github.com/seu-usuario/xurrasco-website.git
git branch -M main
git push -u origin main
\`\`\`

### Passo 2: Deploy na Vercel
1. Acesse https://vercel.com/signup (crie conta com GitHub)
2. Clique em "Add New Project"
3. Selecione seu repositório `xurrasco-website`
4. Clique em "Deploy"
5. Aguarde... pronto! 🎉

Seu site estará em: `https://seu-projeto.vercel.app`

## Opção 2: Netlify

### Passo 1: Build Local
\`\`\`bash
npm run build
\`\`\`

### Passo 2: Deploy
1. Acesse https://netlify.com
2. Clique em "New site from Git"
3. Selecione GitHub e autorize
4. Escolha seu repositório
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Clique em "Deploy"

## Opção 3: Railway

### Passo 1: Envie para GitHub (mesmos passos da Vercel)

### Passo 2: Deploy
1. Acesse https://railway.app
2. Faça login com GitHub
3. Clique em "New Project"
4. Escolha "Deploy from GitHub repo"
5. Selecione seu repositório
6. Railway detectará automaticamente Next.js
7. Clique em Deploy

## Domínio Personalizado

### Com Vercel:
1. Vá para Settings > Domains
2. Adicione seu domínio
3. Siga as instruções de DNS

### Com Netlify:
1. Vá para Site settings > Domain management
2. Clique em "Add domain"
3. Siga o guia de DNS

## Variáveis de Ambiente

Se você tiver variáveis de ambiente, adicione em:

**Vercel:**
- Settings > Environment Variables

**Netlify:**
- Site settings > Build & deploy > Environment

## Troubleshooting

### Erro: "Module not found"
\`\`\`bash
rm -rf node_modules
npm install
\`\`\`

### Erro: "Build failed"
Verifique se todos os imports estão corretos em `app/page.tsx`

### Site lento
- Comprima as imagens
- Use formato WebP
- Verifique o tamanho do bundle

## Próximas Melhorias

- [ ] Adicionar formulário de contato funcional
- [ ] Integrar com Google Analytics
- [ ] Implementar blog
- [ ] Adicionar mais idiomas
- [ ] Otimizar imagens com compressão

---

Seu site está pronto para o mundo! 🚀
