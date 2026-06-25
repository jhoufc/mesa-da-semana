# LOOP_PROJECT_DOCS_INDEX.md — Índice dos Documentos do Loop

Projeto: **Mesa da Semana**

Este índice explica quais documentos devem existir no projeto e a função de cada um.

---

## 1. Documentos principais

### `PRODUCT_SPEC_MESA_DA_SEMANA.md`

Documento de produto.

Contém:

- visão do projeto;
- público-alvo;
- funcionalidades;
- modelo de dados conceitual;
- LGPD;
- monetização;
- roadmap.

### `CLAUDE.md`

Documento de comportamento do agente.

Contém:

- regras de desenvolvimento;
- prioridades;
- padrões de código;
- restrições;
- cuidados de privacidade;
- instruções para o Claude.

---

## 2. Documentos adicionais para rodar em loop

### `AGENT_LOOP_PROTOCOL.md`

Controla o ciclo:

```txt
construir → validar/revisar → testar → documentar → gerar ZIP → repetir
```

### `ACCEPTANCE_SCORECARD.md`

Define a nota final e critérios objetivos de aprovação.

Meta recomendada:

```txt
Segurança/LGPD >= 9.5/10
Isolamento por família = 10/10
Mobile-first >= 9.5/10
Funcionalidade >= 9.0/10
Nota final >= 9.0/10
```

### `QA_TEST_PLAN.md`

Define testes manuais e automatizados.

Prioridades:

- tenant A/B;
- cálculo de planejamento;
- lista de alimentos;
- mobile-first;
- estados vazios;
- sessão e segurança.

### `SECURITY_LGPD_CHECKLIST.md`

Define regras obrigatórias de segurança, LGPD, cookies, anúncios, logs e dados proibidos.

### `BUILD_RELEASE_ZIP_PROCESS.md`

Define como gerar, substituir, arquivar e documentar o ZIP do build.

---

## 3. Documento de build do usuário

Se já existe um documento de build, colocar em um destes caminhos:

```txt
BUILD.md
BUILD_REFERENCE.md
docs/BUILD.md
docs/BUILD_REFERENCE.md
```

O agente deve usar esse documento como referência para comandos específicos do projeto.

---

## 4. Estrutura recomendada na raiz

```txt
/project-root
  CLAUDE.md
  PRODUCT_SPEC_MESA_DA_SEMANA.md
  AGENT_LOOP_PROTOCOL.md
  ACCEPTANCE_SCORECARD.md
  QA_TEST_PLAN.md
  SECURITY_LGPD_CHECKLIST.md
  BUILD_RELEASE_ZIP_PROCESS.md
  BUILD.md
  README.md
  CHANGELOG.md
  /docs
  /scripts
  /release
```

---

## 5. Prompt inicial para o Claude

```txt
Leia primeiro os arquivos:
- CLAUDE.md
- PRODUCT_SPEC_MESA_DA_SEMANA.md
- AGENT_LOOP_PROTOCOL.md
- ACCEPTANCE_SCORECARD.md
- QA_TEST_PLAN.md
- SECURITY_LGPD_CHECKLIST.md
- BUILD_RELEASE_ZIP_PROCESS.md
- BUILD.md, se existir

Depois execute ciclos repetidos seguindo exatamente o fluxo:
construir → validar/revisar → testar → documentar → gerar ZIP → pontuar → repetir.

A cada ciclo, entregue:
1. resumo do que foi feito;
2. arquivos alterados;
3. testes executados;
4. resultado do build;
5. ZIP gerado;
6. score do ciclo;
7. próximo ciclo recomendado.

Não avance se houver falha crítica de segurança, LGPD, tenant ou mobile-first.
A meta final é atingir nota ponderada mínima 9.0/10, com isolamento por família 10/10.
```
