# Guia Completo de Deployment - Xurrasco Website

## Pré-requisitos
- Node.js 18+ instalado (download em nodejs.org)
- Conta em uma plataforma de hosting (recomendamos Vercel, Netlify ou Railway)
- Git instalado (opcional, mas recomendado)

---

## PASSO 1: Preparar o Projeto Localmente

### 1.1 Extrair o ZIP
- Baixe o arquivo ZIP do v0
- Extraia em uma pasta simples: `C:\Projetos\Xurrasco` (Windows) ou `~/Projects/Xurrasco` (Mac/Linux)

### 1.2 Abrir no VS Code
\`\`\`bash
# Navegue até a pasta
cd Xurrasco

# Abra o VS Code
code .
\`\`\`

### 1.3 Instalar Dependências
No terminal do VS Code (Ctrl + `):
\`\`\`bash
npm install --legacy-peer-deps
\`\`\`

### 1.4 Testar Localmente
\`\`\`bash
npm run dev
\`\`\`
Acesse: http://localhost:3000

### 1.5 Fazer Build
\`\`\`bash
npm run build
npm start
\`\`\`

---

## PASSO 2: Deploy em Vercel (RECOMENDADO - Mais Fácil)

### 2.1 Criar Conta
1. Acesse https://vercel.com
2. Clique em "Sign Up"
3. Use email ou GitHub para criar conta

### 2.2 Importar Projeto
1. No dashboard Vercel, clique "Add New Project"
2. Clique "Import Git Repository"
3. Conecte com GitHub (ou Cole a URL do repo)
4. Selecione o repositório
5. Clique "Deploy"

**OU - Upload Manual:**
1. Na dashboard, clique "Add New" → "Project"
2. Selecione "Other" → "Continue"
3. Faça upload da pasta do projeto
4. Clique "Deploy"

### 2.3 Configurar Domínio
1. Na dashboard do projeto, vá em "Settings"
2. Clique em "Domains"
3. Adicione seu domínio customizado (ex: xurrasco.com.br)
4. Siga as instruções de DNS

---

## PASSO 3: Deploy em Netlify

### 3.1 Conectar GitHub
1. Acesse https://netlify.com
2. Clique "Sign up"
3. Conecte com GitHub
4. Autorize Netlify

### 3.2 Deploy
1. Clique "New site from Git"
2. Selecione seu repositório
3. Configuração automática (deixe como está)
4. Clique "Deploy"

### 3.3 Configurar Domínio
1. Na dashboard, vá em "Domain management"
2. Clique "Add custom domain"
3. Siga as instruções

---

## PASSO 4: Deploy em Railway

### 4.1 Criar Conta
1. Acesse https://railway.app
2. Clique "Start Project"
3. Conecte com GitHub

### 4.2 Deploy
1. Clique "Deploy from GitHub"
2. Selecione o repositório
3. Railway detectará que é Next.js
4. Clique "Deploy"

---

## PASSO 5: Configurar Domínio Customizado

### Opção 1: Usar Domínio Que Já Possui
1. Acesse o painel de controle do seu registrador (GoDaddy, Namecheap, etc)
2. Copie os nameservers da plataforma de hosting
3. Substitua os nameservers no registrador
4. Aguarde propagação (15min a 48h)

### Opção 2: Comprar Domínio Novo
1. Vercel, Netlify e Railway oferecem integração com registradores
2. Compre direto na plataforma de hosting
3. Configure automaticamente

---

## PASSO 6: Testar o Site Online

Após o deployment:
1. Acesse o URL fornecido pela plataforma
2. Teste todas as seções: Sobre, Produtos, Processo, Galeria, Depoimentos, Contato
3. Teste em mobile (celular/tablet)
4. Teste a rolagem suave do menu

---

## Troubleshooting

**Erro: "Cannot find module"**
\`\`\`bash
npm install --legacy-peer-deps
npm run build
\`\`\`

**Site não atualiza após deploy**
- Limpe o cache (Ctrl+Shift+Del)
- Aguarde 5 minutos
- Redeploy na plataforma

**Imagens não aparecem**
- Verifique se estão em `/public/images/`
- Reinicie o servidor local

---

## Comandos Úteis

\`\`\`bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start

# Lint do código
npm run lint

# Deletar cache de build
rm -rf .next node_modules
npm install --legacy-peer-deps
npm run build
\`\`\`

---

## Suporte

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Next.js Docs**: https://nextjs.org/docs

Qualquer dúvida, consulte a documentação oficial!
