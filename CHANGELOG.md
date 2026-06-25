# Changelog

## Ciclo 11 — 2026-06-25

### Funcionalidade principal — Listas de compra salvas e reutilizáveis
Sistema completo de gestão de listas para ajudar famílias a planejar compras em ciclos semanais diferentes.

#### Fluxo de uso
1. Gerar sugestão → editar (remover itens) → **salvar com nome** ("Compra base", "Feira leve")
2. Na aba **"Salvas"**, ver todas as listas salvas com preview dos itens
3. Clicar **"Usar esta lista"** clona a lista como ativa
4. Na aba **"Em uso"**, usar como **checklist no mercado** — tocar para marcar item comprado
5. Compartilhar por WhatsApp com checkmarks

#### Backend (5 novas rotas)
- `PATCH /api/plans/:id/save` — salvar plano com nome personalizado (status 'saved')
- `POST /api/plans/:id/clone` — duplicar lista salva como nova lista ativa
- `POST /api/plans/manual` — criar lista manual sem usar sugestão
- `PATCH /api/plans/:id/check/:itemIndex` — marcar/desmarcar item como comprado
- Model ShoppingPlan: novo status 'saved'

#### Frontend — PlanPage redesenhada com 3 abas
- **Nova**: gerar sugestão, editar, salvar com nome
- **Salvas**: ver listas salvas com preview de itens, reusar, excluir
- **Em uso**: checklist interativo no mercado com progresso (comprados X/Y)
- Abas com design pill toggle (bg-earth-100 com indicador branco)
- Card de resumo gradient-card-dark
- Botão remover item 32px (maior que antes)
- WhatsApp share com checkmarks (✅/⬜)

### Testes
- Jest: 26/26 | TypeScript: OK | Build: OK (248KB gzip 73KB) | ZIP: 99KB

---

## Ciclo 10 — 2026-06-25

### UX — Edição de preço redesenhada
- Preço com preço: botão com fundo verde claro + ícone de lápis (indica editabilidade)
- Preço sem preço: botão com borda tracejada âmbar "Preço?" (indica ação necessária)
- Editor expandido: input com prefixo "R$", botão verde redondo (check) e botão cinza redondo (X), todos 36px — bem espaçados
- Botões de confirmação/cancelamento são ícones SVG em círculos (não texto pequeno)

### Sugestão de compra inteligente
- Motor de planejamento agora recebe composição familiar (adultos + crianças por faixa)
- Calcula pessoas-equivalentes: adulto=1.0, 0-3=0.35, 4-10=0.55, 11-16=0.80
- Quantidades de alimentos escaladas por número de pessoas
- Itens infantis (fraldas, lenços) só aparecem se há crianças na casa
- Itens de higiene/limpeza escalados por fator menor (0.5/0.3)
- Se orçamento é apertado, reduz quantidade para 1x com nota "reduzido pelo orçamento"
- Frontend mostra badge "Sugestão para X pessoas-equivalentes"
- Itens com qty > 1 mostram "2x · R$24,90/un"

### Testes
- Jest: **25/25** passando (+7 novos):
  - getEquivalentPersons: null, 2 adultos + criança, cenário QA
  - generateShoppingList com família: crianças incluem fraldas, sem crianças exclui fraldas, família maior = mais quantidade, retorna equivalentPersons
- TypeScript: OK | Build: OK (241KB gzip 72KB)

### Fix
- `trust proxy` habilitado no Express (resolve erro SquareCloud X-Forwarded-For)

---

## Ciclo 9 — 2026-06-25

### Corrigido
- **Zoom no mobile**: inputs agora usam `font-size: 16px` (previne auto-zoom do iOS)
- **Scroll horizontal**: `overflow-x: hidden` no html/body, auditado elementos com translate
- **Fetch timeout**: AbortController 10s previne trava quando backend offline

### Funcionalidades novas
- **Página Minha Família** (`/app/familia`): editar adultos e crianças por faixa etária, cidade, estado, frequência de compra. Contador visual de membros no topo
- **Onboarding guiado no Dashboard**: checklist de 4 passos para novos usuários (renda → contas → itens → preços). Passos completados aparecem com check verde
- **Itens editáveis**: alterar prioridade (essencial/importante/opcional), ocultar/ativar itens sugeridos, excluir itens próprios
- **Adicionar item novo**: formulário com nome, categoria, prioridade, preço e unidade
- **Filtros na lista de itens**: Todos, Sem preço, Ativos, Ocultos — com contadores
- **Lista de compra editável**: botão X para remover itens da sugestão gerada, total recalcula em tempo real
- **Atalho "Família"** no dashboard com 3 atalhos (Renda, Contas, Família)

### Testes
- Jest: 18/18 | TypeScript: OK | ESLint: 0 erros | Build: OK (238KB gzip 71KB)
- Onboarding testado com novo usuário: checklist aparece corretamente
- Família, Itens editáveis, Planejar — validados em 375px
- ZIP: 95KB

---

## Ciclo 8 — 2026-06-25

### Implementado — Layout Nota 9.5
Redesign profundo focado em elevar qualidade visual de 8 para 9.5.

#### Sistema de design
- **Gradientes CSS customizados**: gradient-hero, gradient-card-dark, gradient-brand, gradient-warm
- **Sombras de cor**: shadow-brand (verde), shadow-warm (dourado), shadow-night (escuro), shadow-card
- **Texto gradiente**: text-gradient dourado para destaques
- **Pattern decorativo**: grid de pontos sutis no hero
- **Elementos decorativos**: círculos translúcidos nos cards escuros

#### Landing page (9 seções alternadas escuro/claro)
1. Hero gradient escuro com pattern de pontos, badge animado "100% GRATUITO", título 2.75rem com text-gradient dourado, CTA dourado + link secundário
2. Card de exemplo (claro) com ícone gradiente, sub-cards em 3 cores com sombras de cor
3. "Três passos" (escuro) com ícones 56px em quadrados gradiente
4. "Feito para famílias reais" (claro) com números 2rem em cards shadow-card
5. Privacidade (escuro) com card glassmorphism e badges translúcidos
6. FAQ (claro) com cards shadow-card
7. Dicas/Apoiar (escuro) com cards translúcidos hover
8. CTA final (claro) com botão gradient-card-dark
9. Footer escuro com nome dourado

#### Dashboard
- Card principal gradient-card-dark com círculos decorativos
- Renda em display 2.75rem, contas em caixa glass com ícone seta
- Sub-cards gradient-brand e gradient-warm com sombras de cor
- Status pill com dot colorido
- CTA gradient-brand com ícone
- Atalhos com ícones em quadrados gradiente

#### Login/Registro
- Split screen: metade escura com ícone dourado, formulário em sheet claro rounded-t-2rem

#### Fix técnico
- AbortController com timeout 10s no fetch API (previne trava quando backend offline)

### Testes
- Jest: 18/18 | TypeScript: OK | ESLint: 0 erros | Build: OK (226KB gzip 69KB)
- Screenshots: Landing (hero, card, passos, números, privacidade, FAQ, footer), Login, Dashboard

---

## Ciclo 7 — 2026-06-24

### Implementado — Refinamento Visual Profundo
Seguindo feedback do usuário: seções escuras/claras alternadas, subtom índigo/azul-noite, ícones e tipografia maiores, mais espaço, mais informação.

#### Mudanças visuais
- **Nova cor `night`** (índigo escuro #141726) como subtom além do verde — usado em hero, seções, cards, login
- **Landing page com 9 seções alternadas** escuro/claro:
  1. Header escuro com botão pill
  2. Hero escuro — título 2.5rem serif, badge "100% GRATUITO", texto âmbar destaque
  3. Card de exemplo (claro) — sub-cards coloridos (escuro/verde/âmbar)
  4. "Simples de usar" (escuro) — ícones 56px em quadrados coloridos
  5. "Feito para famílias reais" (claro) — números grandes 50+, 5, R$0
  6. "Seus dados são só seus" (escuro) — ícone cadeado + badges de segurança
  7. FAQ (claro) — 4 perguntas comuns
  8. Cards Dicas/Apoiar (escuro) — ícones 48px com hover
  9. CTA final + Footer (claro/escuro)
- **Login/Registro split screen**: metade superior escura com ícone grande, formulário em card claro com rounded-t-[2rem]
- **Dashboard com card principal escuro (night-900)**: renda em display 4xl branco, contas com ícone seta, sub-cards verde/âmbar, atalhos com ícones
- **Ícones maiores**: 48-56px nos passos, 40px nos atalhos, 16px nos badges
- **Tipografia maior**: títulos 2.5-3rem, subtítulos 2rem, valores financeiros 2-2.5rem
- **Mais espaçamento**: py-14 entre seções, p-6 nos cards, gap-5 entre elementos
- **Placeholders nos inputs**: textos de exemplo amigáveis

### Testes executados
- Jest: 18/18 passando
- TypeScript: sem erros
- Vite build: sucesso (226KB JS gzip 68KB)
- Mobile 360px: Landing (9 seções), Login, Dashboard — todos validados
- ZIP gerado: 91KB

---

## Ciclo 6 — 2026-06-24

### Implementado — Redesign Visual Completo
Seguindo o documento `direcao-design.md`, foi feita auditoria visual completa e redesign de todos os componentes e páginas.

#### Problemas corrigidos
- Removida aparência genérica de template SaaS/IA
- Removidos emojis da navegação — substituídos por ícones SVG coerentes
- Removido hero centralizado previsível — substituído por layout assimétrico
- Removido header com banner verde sólido genérico
- Removidos cards grid 2x2 idênticos sem hierarquia
- Removida paleta verde genérica Tailwind (#22c55e)

#### Nova direção visual
- **Paleta quente**: verde-oliva/esmeralda (brand), âmbar (warm), terra (earth)
- **Tipografia**: DM Serif Display (títulos serif) + DM Sans (corpo)
- **Botões pill** (rounded-full) em vez de rounded-lg genérico
- **Cards com bordas 2xl/3xl** e sombras sutis
- **Labels uppercase tracking-wide** nos formulários
- **Header branco** com borda sutil (não banner colorido)
- **Bottom nav com ícones SVG** em círculos
- **Landing page**: hero assimétrico, card de exemplo com resumo semanal, seção "Como funciona" com ícones variados, faixa verde "Privacidade é prioridade", cards Dicas/Apoiar com ícones, footer com navegação completa
- **Dashboard**: card principal grande com hierarquia (renda grande, contas à direita), sub-cards com cores diferentes por função
- **Login/Cadastro**: card centralizado com bordas 3xl, fundo warm-50
- **Cookie banner**: redesenhado com botões pill e tipografia reduzida

#### Arquivos alterados (10)
- tailwind.config.js — nova paleta + fontes
- index.html — Google Fonts + bg/font classes
- LandingPage.tsx — redesign completo
- LoginPage.tsx — redesign
- RegisterPage.tsx — redesign
- DashboardPage.tsx — redesign com hierarquia
- AppLayout.tsx — header + bottom nav redesenhados
- Button.tsx — pill buttons com nova paleta
- Card.tsx — bordas 2xl com earth palette
- Input.tsx / Select.tsx — labels uppercase, bordas earth
- CookieBanner.tsx — redesenhado

### Testes executados
- Jest: 18/18 passando
- TypeScript: sem erros
- ESLint: 0 erros
- Vite build: sucesso (219KB JS gzip 67KB)
- Mobile 360px: Landing (hero, como funciona, privacidade, cards, footer) — OK
- Mobile 360px: Login, Dashboard com dados reais — OK
- ZIP gerado: 89KB

---

## Ciclo 5 — 2026-06-24

### Implementado
- Página de doações (/doar) com Pix, transparência e aviso de gratuidade
- Página de dicas de economia (/dicas) com 7 orientações educativas
- Página de Política de Cookies (/cookies)
- Cards "Dicas" e "Apoiar" na landing page
- Link para Política de Cookies no rodapé da landing
- Compartilhar lista de compra por WhatsApp no planejamento
- .gitignore configurado

### Testes executados
- Jest: 18/18 passando
- TypeScript: sem erros
- ESLint: 0 erros
- Vite build: sucesso (209KB JS gzip 65KB)
- Mobile 360px: Landing atualizada, Dicas, Doações — OK
- ZIP gerado: 86KB

### Segurança/LGPD
- Anúncios/doações apenas em páginas públicas (não no dashboard)
- Doação é opcional e transparente
- Compartilhamento WhatsApp não envia dados ao servidor
- Nenhum dado privado exposto em páginas públicas

---

## Ciclo 4 — 2026-06-24

### Implementado
- Teste multi-tenant A/B completo com MongoDB real
- Teste de acesso cruzado por ID (retorna 404, sem vazamento)
- Teste de auth sem cookie (retorna 401)
- Teste de exportação de dados isolada por família
- Teste de exclusão de conta (remove dados, Família A não afetada)
- Teste visual completo do frontend com backend rodando
- Validação de todas as telas privadas no mobile 360px

### Testes executados (todos aprovados)
- Jest: 18/18 passando
- TypeScript: sem erros
- ESLint: 0 erros
- Vite build: sucesso
- **MULTI-TENANT A/B APROVADO:**
  - Família B não vê rendas da Família A
  - Família B não vê contas da Família A
  - Família B não vê itens da Família A
  - Família B não consegue editar renda da A (404)
  - Família B não consegue deletar renda da A (404)
  - Acesso sem auth retorna 401
  - Exportação retorna só dados da própria família
  - Exclusão de B não afeta dados de A
- **TELAS MOBILE VALIDADAS:**
  - Landing (360px, 768px)
  - Login (360px)
  - Cadastro (360px)
  - Termos (360px)
  - Dashboard com dados reais (360px)
  - Rendas com dados reais (360px)
  - Contas com dados reais (360px)
  - Itens e Preços com dados reais (360px)
  - Planejamento de compra com resultado (360px)
  - Configurações (360px)
  - Cookie banner (360px)

### Pendências
- Testes e2e automatizados
- Geração de ZIP final

---

## Ciclo 3 — 2026-06-24

### Implementado
- Banner de cookies com consentimento (necessários / todos)
- Cookie de consentimento salvo com SameSite=Lax, max-age 1 ano
- Banner desaparece após aceite, reaparece se cookie expirar
- Página de Política de Cookies (/cookies)
- ESLint configurado e rodando sem erros (0 erros, 1 warning aceitável)
- Correção de catch blocks vazios em 3 páginas

### Testes executados
- Jest: 18/18 passando
- TypeScript: sem erros
- ESLint: 0 erros, 1 warning
- Vite build: sucesso (204KB JS gzip 63KB)
- Mobile 360px: Landing com cookie banner — OK
- Mobile 360px: Login, Cadastro, Termos — OK
- Tablet 768px: Landing — OK
- Cookie banner: aceite funciona, banner some, cookie salvo

### Segurança/LGPD
- Banner de cookies conforme LGPD implementado
- Página de Política de Cookies disponível
- Consentimento registrado antes de analytics/ads

### Pendências
- Teste multi-tenant A/B requer MongoDB
- Teste das telas privadas requer backend + DB
- Testes e2e pendentes

---

## Ciclo 2 — 2026-06-24

### Implementado
- 18 testes unitários do motor de planejamento financeiro (toWeekly, calculateWeeklySummary, generateShoppingList)
- Cenário QA completo: família com R$500/semana e contas típicas
- Onboarding familiar em 3 etapas (localização, composição, preferências)
- Página de configurações com exportação e exclusão de dados (LGPD)
- Rota `/api/privacy/export` — exporta todos os dados da família em JSON
- Rota `/api/privacy/delete-account` — exclui conta, família e todos os dados vinculados
- Confirmação dupla para exclusão de conta
- Link de configurações no header

### Testes executados
- Jest: 18/18 passando
- TypeScript: sem erros
- Vite build: sucesso (201KB JS gzip 63KB)
- Mobile 360px: Landing, Login, Cadastro, Termos — todos OK
- Tablet 768px: Landing — OK

### Segurança/LGPD
- Exclusão de dados implementada conforme LGPD
- Exportação de dados limitada à família autenticada
- Onboarding não coleta dados proibidos (apenas quantidade de crianças por faixa)

### Pendências
- Teste multi-tenant A/B requer MongoDB rodando
- ESLint config pendente
- Teste das telas privadas (dashboard, renda, contas) requer backend + DB
- Banner de cookies pendente

---

## Ciclo 1 — 2026-06-24

### Implementado
- Estrutura completa do projeto (backend + frontend)
- Backend Express com auth JWT (cookie HttpOnly), rate limiting, helmet
- Models MongoDB: User, Family, Income, Expense, FamilyItem, ShoppingPlan
- Todas as queries privadas filtram por `familyId` da sessão
- Validação com Zod em todas as rotas
- Frontend React + Vite + TypeScript + Tailwind CSS
- Layout mobile-first com navegação inferior
- Páginas: Landing, Login, Cadastro, Dashboard, Renda, Contas, Itens/Preços, Planejar Compra
- Lista base de 50 itens (alimentos, higiene, limpeza)
- Motor de planejamento: cálculo semanal, sugestão de compra por prioridade
- Páginas públicas: Termos de Uso, Política de Privacidade
- Estados vazios com orientação acolhedora
- Proteção de rotas privadas
- Deploy configurado para SquareCloud

### Segurança/LGPD
- JWT em cookie HttpOnly/Secure/SameSite
- Senha com bcrypt (12 rounds)
- Rate limiting em auth (20 req/15min)
- Helmet para headers de segurança
- familyId resolvido pela sessão, nunca pelo frontend
- Sem dados sensíveis em localStorage/cookies/URL/logs
- Não coleta CPF/RG/dados bancários/nomes de crianças
- Mensagens de erro genéricas (sem enumeração de e-mail)

### Testes executados
- TypeScript: sem erros
- Vite build: sucesso (194KB JS gzip 61KB)
- Revisão de código: todas as queries filtram por familyId

### Pendências
- MongoDB não disponível para teste manual completo
- Teste multi-tenant A/B pendente (requer servidor rodando)
- Teste mobile em navegador pendente
- ESLint config pendente
- Onboarding familiar pendente
- Exclusão/exportação de dados pendente
