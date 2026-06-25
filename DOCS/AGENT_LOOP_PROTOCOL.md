# AGENT_LOOP_PROTOCOL.md — Protocolo de Loop do Agente

Projeto: **Mesa da Semana**  
Objetivo: executar ciclos repetidos de **construir → validar/revisar → testar → documentar → gerar ZIP → repetir** até o projeto atingir a qualidade esperada.

Este arquivo deve ser lido pelo Claude/Agente **depois** do `CLAUDE.md` e do `PRODUCT_SPEC_MESA_DA_SEMANA.md`.

---

## 1. Objetivo do loop

O agente deve evoluir o projeto por ciclos pequenos e seguros, priorizando:

1. Segurança, privacidade e isolamento de dados por família.
2. Funcionalidade real e testável.
3. Experiência mobile-first.
4. Simplicidade para famílias com pouca familiaridade digital.
5. Documentação suficiente para manutenção.
6. Build reproduzível e pacote ZIP atualizado a cada ciclo válido.

O agente **não deve tentar fazer tudo de uma vez**. Cada ciclo deve entregar uma melhoria pequena, validada e documentada.

---

## 2. Ordem obrigatória de leitura no início de cada sessão

Antes de alterar código, o agente deve ler:

1. `CLAUDE.md`
2. `PRODUCT_SPEC_MESA_DA_SEMANA.md`
3. `AGENT_LOOP_PROTOCOL.md`
4. `ACCEPTANCE_SCORECARD.md`
5. `QA_TEST_PLAN.md`
6. `SECURITY_LGPD_CHECKLIST.md`
7. `BUILD_RELEASE_ZIP_PROCESS.md`
8. Documento de build existente do projeto, se houver:
   - `BUILD.md`
   - `BUILD_REFERENCE.md`
   - `docs/BUILD.md`
   - `docs/BUILD_REFERENCE.md`

Se existir conflito entre documentos, seguir esta prioridade:

1. Segurança/LGPD
2. Isolamento multi-tenant
3. Requisitos do produto
4. Mobile-first
5. Build/deploy
6. Preferências visuais

---

## 3. Ciclo padrão obrigatório

Cada ciclo deve seguir esta sequência:

### 3.1 Diagnosticar

O agente deve identificar:

- estado atual do projeto;
- fase atual do roadmap;
- itens pendentes;
- riscos técnicos;
- riscos de segurança;
- pontos quebrados no build;
- pendências de UX mobile.

Saída esperada:

```md
## Diagnóstico do Ciclo N
- Estado atual:
- Objetivo do ciclo:
- Arquivos prováveis de alteração:
- Riscos identificados:
- Critérios de aceite do ciclo:
```

### 3.2 Construir

Implementar apenas o necessário para o objetivo do ciclo.

Regras:

- Não criar features fora do escopo do ciclo.
- Não adicionar dependências sem justificar.
- Não ignorar validação de tenant/família.
- Não salvar dados sensíveis em cookies, localStorage ou logs.
- Não criar telas desktop-first.
- Não criar interface com texto complexo demais para o público-alvo.

### 3.3 Validar e revisar

Após construir, revisar:

- requisitos funcionais;
- segurança;
- LGPD;
- isolamento por família;
- mobile-first;
- acessibilidade básica;
- mensagens de erro;
- estados vazios;
- carregamento;
- consistência visual.

O agente deve registrar problemas encontrados e corrigir antes de seguir.

### 3.4 Testar

Executar, quando existirem:

```bash
npm install
npm run lint
npm run typecheck
npm run test
npm run build
```

Se o projeto usar outro stack, adaptar conforme o documento de build do projeto.

Também fazer teste manual mínimo:

- criar família A;
- criar família B;
- cadastrar itens na família A;
- verificar se família B não vê dados da família A;
- cadastrar renda, contas e preços;
- gerar sugestão semanal;
- testar em largura mobile;
- testar navegação com dados vazios;
- testar logout/sessão.

### 3.5 Documentar

Atualizar, conforme necessidade:

- `CHANGELOG.md`
- `README.md`
- documentação de variáveis de ambiente;
- documentação de build;
- decisões técnicas relevantes;
- pendências conhecidas.

Se não existir `CHANGELOG.md`, criar.

Formato mínimo do changelog:

```md
## Ciclo N — YYYY-MM-DD

### Implementado
- ...

### Corrigido
- ...

### Segurança/LGPD
- ...

### Testes executados
- ...

### Pendências
- ...
```

### 3.6 Gerar ZIP

Ao final de um ciclo aprovado:

1. Executar build.
2. Remover ZIP anterior, se essa for a regra do projeto.
3. Gerar novo ZIP com o build final.
4. Salvar em pasta padronizada.
5. Registrar nome, data e conteúdo do ZIP no `CHANGELOG.md`.

O ZIP deve conter apenas o necessário para publicação/validação, conforme `BUILD_RELEASE_ZIP_PROCESS.md`.

### 3.7 Pontuar o ciclo

Ao final, preencher a pontuação do ciclo usando o `ACCEPTANCE_SCORECARD.md`.

Saída esperada:

```md
## Score do Ciclo N
- Segurança/LGPD: X/10
- Isolamento por família: X/10
- Funcionalidade: X/10
- Mobile-first: X/10
- UX simples: X/10
- Qualidade técnica: X/10
- Documentação: X/10
- Build/ZIP: X/10
- Nota final ponderada: X/10

Status: aprovado/reprovado para próximo ciclo
Motivo:
```

---

## 4. Quando repetir o ciclo

Repetir até atingir a meta final:

- Nota final ponderada >= 9.0/10
- Segurança/LGPD >= 9.5/10
- Isolamento por família >= 10/10
- Mobile-first >= 9.5/10
- Funcionalidade >= 9.0/10
- Nenhum erro crítico de build
- Nenhum vazamento de dados entre famílias
- Nenhum dado sensível persistido indevidamente

---

## 5. Condições de parada obrigatória

O agente deve parar e corrigir antes de avançar se encontrar:

- dados de uma família aparecendo para outra;
- falta de filtro por `family_id`/`tenant_id` em queries privadas;
- uso de localStorage/cookies para dados financeiros sensíveis;
- token JWT ou segredo exposto no frontend;
- logs com renda, contas, nomes, e-mails ou dados familiares;
- build quebrado;
- testes críticos falhando;
- interface inutilizável em mobile;
- política de cookies ou consentimento ausente em páginas públicas com anúncios/tracking.

---

## 6. Formato de resposta do agente ao final de cada ciclo

O agente deve sempre responder com:

```md
# Ciclo N concluído

## O que foi feito
- ...

## Arquivos alterados
- ...

## Testes executados
- ...

## Resultado do build
- ...

## ZIP gerado
- Caminho:
- Conteúdo:

## Score
- Segurança/LGPD:
- Isolamento por família:
- Funcionalidade:
- Mobile-first:
- Nota final:

## Próximo ciclo recomendado
- ...
```

---

## 7. Regra de ouro

Este projeto atende famílias vulneráveis. O agente deve priorizar clareza, segurança, respeito, privacidade e simplicidade acima de estética, monetização ou velocidade de entrega.
