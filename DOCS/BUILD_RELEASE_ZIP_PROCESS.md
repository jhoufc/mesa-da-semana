Guia de Deploy para SquareCloud
Node.js — Backend (Express) + Frontend (React/Vite) em um único ZIP
Aplicável a qualquer projeto com a mesma arquitetura
1. Visão Geral
A SquareCloud hospeda aplicações Node.js a partir de um arquivo ZIP. O deploy unifica backend e frontend em um único pacote: o backend Express serve a API e também os arquivos estáticos do frontend (build do Vite/React).
Arquitetura do Deploy
Cliente (Browser)
    │
    └──▶ SquareCloud (Node.js)
            │
            ├── /api/*        → Express (backend)
            └── /*            → express.static (frontend/public/)
2. Pré-requisitos
Node.js instalado (para rodar o script de build)
JDK instalado (para o comando jar — gera ZIP compatível)
Conta na SquareCloud com plano ativo
Frontend já buildado (npm run build no frontend)

IMPORTANTE: Não use PowerShell Compress-Archive nem System.IO.Compression para gerar o ZIP. A SquareCloud rejeita esses formatos. Use o comando jar do JDK.
3. Estrutura do ZIP
O ZIP final deve conter exatamente esta estrutura:
meu-projeto.zip
├── squarecloud.app          ← config da SquareCloud
├── package.json             ← raiz, com TODAS as dependências do backend
├── start.js                 ← ponto de entrada (1 linha)
├── .env                     ← variáveis de ambiente
├── backend/
│   ├── package.json          ← backend package.json
│   └── src/                 ← código do backend
│       ├── app.js
│       ├── server.js
│       ├── controllers/
│       ├── models/
│       ├── routes/
│       ├── middlewares/
│       └── services/
└── frontend/
    └── public/              ← build do Vite (RENOMEADO de dist/)
O que NÃO incluir
Excluir
Motivo
node_modules/
SquareCloud instala automaticamente
frontend/src/
Código fonte do frontend (já buildado)
frontend/node_modules/
Dependencias de dev do frontend
.git/
Histórico do repositório
dist/ (no nome)
SquareCloud bloqueia pasta dist/


4. Arquivos de Configuração
4.1 squarecloud.app
Arquivo de configuração obrigatório da SquareCloud. Fica na raiz do ZIP.
DISPLAY_NAME=MeuProjeto
MAIN=start.js
MEMORY=512
VERSION=recommended

Campo
Valor
Descrição
DISPLAY_NAME
MeuProjeto
Nome exibido no painel
MAIN
start.js
Arquivo de entrada
MEMORY
512
RAM em MB (mínimo recomendado)
VERSION
recommended
Versão do Node.js

4.2 start.js (raiz)
Arquivo de entrada que apenas carrega o servidor do backend:
require('./backend/src/server');
4.3 package.json (raiz)
DEVE conter TODAS as dependências que o backend precisa. A SquareCloud roda npm install na raiz.
{
  "name": "meu-projeto",
  "version": "1.0.0",
  "main": "start.js",
  "scripts": {
    "start": "node start.js"
  },
  "dependencies": {
    "express": "^5.x",
    "mongoose": "^9.x",
    "dotenv": "^17.x",
    "cors": "^2.x",
    "jsonwebtoken": "^9.x",
    "bcryptjs": "^3.x"
  }
}
Dica: Copie as dependências do backend/package.json para cá. Não inclua devDependencies.
4.4 Backend servindo o Frontend
No app.js do backend, sirva os arquivos estáticos do frontend:
// No final do app.js, ANTES do module.exports
const path = require('path');

const frontendDist = path.join(__dirname, '../../frontend/public');
app.use(express.static(frontendDist));

// Fallback para SPA (React Router)
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDist, 'index.html'));
});
Importante: O caminho é ../../frontend/public porque o app.js está em backend/src/. CORS deve ser aplicado apenas em /api, não globalmente.

5. Script de Deploy (zip-deploy.js)
Este script automatiza a montagem da pasta temporária e gera o ZIP com jar. Copie para a raiz do projeto.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const PROJECT_NAME = 'meu-projeto';
const tmpDir = path.join(require('os').tmpdir(), PROJECT_NAME + '-deploy');

// Limpa e recria
fs.rmSync(tmpDir, { recursive: true, force: true });
fs.mkdirSync(path.join(tmpDir, 'backend'), { recursive: true });
fs.mkdirSync(path.join(tmpDir, 'frontend'), { recursive: true });

// Copia arquivos raiz
for (const f of ['squarecloud.app', 'package.json', 'start.js', '.env']) {
  if (fs.existsSync(f)) fs.copyFileSync(f, path.join(tmpDir, f));
}

// Copia backend (package.json + src/)
fs.copyFileSync('backend/package.json', path.join(tmpDir, 'backend/package.json'));
copyDirSync('backend/src', path.join(tmpDir, 'backend/src'));

// Copia frontend/dist como frontend/public
copyDirSync('frontend/dist', path.join(tmpDir, 'frontend/public'));

// Gera zip com jar
const zipPath = path.resolve(PROJECT_NAME + '-squarecloud.zip');
try { fs.unlinkSync(zipPath); } catch {}
execSync(`jar -cfM "${zipPath}" .`, { cwd: tmpDir, stdio: 'inherit' });

// Verifica
const stats = fs.statSync(zipPath);
console.log(`ZIP criado: ${(stats.size / 1024).toFixed(0)} KB - ${zipPath}`);

// Cleanup
fs.rmSync(tmpDir, { recursive: true, force: true });

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirSync(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

6. Passo a Passo do Deploy
6.1 Build do Frontend
cd frontend
npm run build
cd ..
Isso gera a pasta frontend/dist/ com os arquivos estáticos.
6.2 Gerar o ZIP
node zip-deploy.js
O script cria o arquivo meu-projeto-squarecloud.zip na raiz.
6.3 Upload na SquareCloud
Acesse squarecloud.app/dashboard
Clique em Deploy ou arraste o ZIP
Aguarde o build e start
Verifique os logs no painel
7. Variáveis de Ambiente (.env)
O .env vai dentro do ZIP. Exemplo:
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=sua-chave-secreta
NODE_ENV=production
PORT=80
CORS_ORIGIN=https://seusite.squareweb.app
Atenção com API Keys que contêm $: No painel da SquareCloud, envolva o valor com aspas simples para evitar que o shell interprete o $. Exemplo: ASAAS_API_KEY='$aas_abc123'

8. Troubleshooting
Problema
Solução
ZIP rejeitado pela SquareCloud
Use jar para gerar o ZIP (não PowerShell)
Pasta dist/ bloqueada
Renomear para public/ (o script já faz isso)
API Key vazia em produção
Envolver com aspas simples no painel se contém $
CORS bloqueando CSS/JS
Aplicar CORS apenas em /api, não globalmente
Frontend retorna 404
Verificar fallback com res.sendFile no app.js
Erro de dependência
Conferir package.json da raiz com todas as deps
Memória insuficiente
Aumentar MEMORY no squarecloud.app (512 mínimo)
Datas erradas (UTC vs BR)
Usar UTC-3 fixo (Brazil aboliu horário de verão)

9. Checklist pré-Deploy
Frontend buildado (npm run build)
package.json da raiz com TODAS as dependências do backend
squarecloud.app configurado (MAIN=start.js)
start.js apontando para o server correto
.env com todas as variáveis necessárias
app.js servindo frontend/public com express.static
CORS restrito a /api (não global)
ZIP gerado com jar (não PowerShell)
node_modules, .git, frontend/src EXCLUÍDOS do ZIP
10. Adaptando para Outro Projeto
Para usar este modelo em um novo projeto:
Copie os 4 arquivos para a raiz: squarecloud.app, start.js, package.json, zip-deploy.js
Edite squarecloud.app: altere DISPLAY_NAME
Edite package.json: copie as dependências do seu backend
Edite zip-deploy.js: altere PROJECT_NAME
Edite start.js: ajuste o path se o server não está em backend/src/server.js
No app.js do backend: adicione express.static apontando para frontend/public
Crie o .env com suas variáveis
Rode: npm run build (frontend) e depois node zip-deploy.js
