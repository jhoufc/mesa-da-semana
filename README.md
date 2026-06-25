# Mesa da Semana

Aplicação web gratuita para ajudar famílias de baixa renda a organizar renda, contas e compras semanais.

## Stack

- **Backend:** Node.js + Express + MongoDB/Mongoose
- **Frontend:** React + Vite + TypeScript + Tailwind CSS
- **Auth:** JWT em cookie HttpOnly
- **Deploy:** SquareCloud

## Como rodar localmente

### Pré-requisitos

- Node.js 18+
- MongoDB local ou Atlas

### Instalação

```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### Configuração

Copie `.env.example` para `.env` na raiz e no `backend/`:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

Edite com suas credenciais MongoDB e JWT_SECRET.

### Desenvolvimento

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

Acesse `http://localhost:5173`.

### Build de produção

```bash
cd frontend && npm run build
```

### Deploy (SquareCloud)

```bash
node zip-deploy.js
```

O ZIP será gerado em `release/mesa-da-semana-current.zip`.

## Estrutura

```
backend/src/     - API Express
frontend/src/    - React SPA
DOCS/            - Documentação do projeto
release/         - ZIPs de deploy
```

## Privacidade

- Dados privados isolados por família (multi-tenant)
- Sem coleta de CPF, documentos ou nome de crianças
- JWT em cookie HttpOnly/Secure/SameSite
- Rate limiting em auth
