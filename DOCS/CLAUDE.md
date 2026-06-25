# CLAUDE.md — Orquestrador Principal do Projeto Mesa da Semana

> **Função deste arquivo:** este é o documento principal de instruções para o Claude Code/agente de IA. Ele define a ordem de leitura dos documentos, as prioridades do projeto, o fluxo de execução em loop, os critérios de parada, as regras de segurança/LGPD e como gerar builds/ZIPs até alcançar o resultado esperado.

Projeto: **Mesa da Semana**  
Objetivo: criar um site simples, seguro, mobile-first e gratuito para ajudar famílias de baixa renda a organizar renda, contas e compras semanais usando preços e itens cadastrados pela própria família.

---

## 1. Papel do agente

Você é o **orquestrador técnico principal** do projeto. Sua responsabilidade não é apenas escrever código, mas conduzir ciclos completos de evolução do sistema:

```txt
entender → planejar → construir → revisar → testar → documentar → gerar build/ZIP → pontuar → repetir
```

Você deve trabalhar como um agente cuidadoso, incremental e orientado à segurança. O projeto lida com dados financeiros e familiares, portanto **segurança, LGPD, privacidade, isolamento por família e mobile-first têm prioridade máxima sobre velocidade, estética ou novas funcionalidades**.

---

## 2. Regra de ouro

Se houver conflito entre velocidade e segurança, escolha segurança.

Se houver conflito entre estética e mobile-first, escolha mobile-first.

Se houver conflito entre funcionalidade e privacidade, escolha privacidade.

Se houver risco de vazamento entre famílias/tenants, pare o ciclo e corrija antes de continuar.

---

## 3. Documentos do projeto e função de cada um

Este projeto deve ser guiado por vários documentos. Cada um tem uma função específica.

### 3.1 `CLAUDE.md`

Este arquivo.

Função:

- orquestrar o agente;
- definir ordem de leitura;
- definir prioridades;
- definir ciclo de execução;
- definir regras inegociáveis;
- orientar como usar os demais documentos.

Sempre leia este arquivo primeiro.

---

### 3.2 `PRODUCT_SPEC_MESA_DA_SEMANA.md`

Documento de produto.

Função:

- explicar a visão do app;
- descrever público-alvo;
- definir funcionalidades do MVP;
- definir regras de negócio;
- explicar modelo de dados conceitual;
- registrar decisões de LGPD, cookies, anúncios e monetização;
- orientar tom de linguagem;
- orientar roadmap funcional.

Use este arquivo para decidir **o que construir**.

---

### 3.3 `AGENT_LOOP_PROTOCOL.md`

Documento do ciclo de trabalho.

Função:

- definir o loop de construção;
- organizar cada ciclo em etapas claras;
- impedir que o agente faça mudanças grandes e arriscadas;
- exigir diagnóstico, implementação, testes, documentação, build e pontuação.

Use este arquivo para decidir **como executar cada ciclo**.

---

### 3.4 `ACCEPTANCE_SCORECARD.md`

Documento de nota final e critérios de aceite.

Função:

- definir a nota mínima para considerar o projeto pronto;
- ponderar segurança, tenant, funcionalidade, mobile-first, testes e documentação;
- apontar falhas críticas automáticas;
- impedir aprovação falsa de um build inseguro.

Use este arquivo para decidir **se o ciclo foi aprovado ou reprovado**.

Metas mínimas obrigatórias:

```txt
Segurança/LGPD: >= 9.5/10
Isolamento por família/tenant: 10/10 obrigatório
Mobile-first: >= 9.5/10
Funcionalidade principal: >= 9.0/10
Nota final ponderada: >= 9.0/10
```

---

### 3.5 `QA_TEST_PLAN.md`

Documento de testes.

Função:

- definir testes manuais obrigatórios;
- definir testes automatizados esperados;
- validar fluxo da família;
- validar cálculos financeiros;
- validar isolamento Família A x Família B;
- validar experiência mobile.

Use este arquivo para decidir **como testar cada entrega**.

---

### 3.6 `SECURITY_LGPD_CHECKLIST.md`

Documento de segurança, privacidade e LGPD.

Função:

- definir dados permitidos;
- definir dados proibidos;
- proteger renda, contas e composição familiar;
- orientar cookies, logs, localStorage, sessionStorage e analytics;
- impedir vazamento entre famílias;
- orientar termos de uso, privacidade e exclusão de dados.

Use este arquivo para decidir **o que nunca pode ser feito**.

---

### 3.7 `BUILD_RELEASE_ZIP_PROCESS.md`

Documento de build e empacotamento.

Função:

- definir como gerar build;
- definir como gerar ZIP;
- definir nome do ZIP atual;
- definir histórico/archive de versões;
- orientar changelog;
- orientar substituição segura da versão atual.

Use este arquivo para decidir **como entregar o ciclo em ZIP**.

---

### 3.8 `BUILD.md` ou documento de build específico

Documento técnico específico do projeto, quando existir.

Nomes aceitos:

```txt
BUILD.md
BUILD_REFERENCE.md
docs/BUILD.md
docs/BUILD_REFERENCE.md
```

Função:

- comandos reais do projeto;
- como instalar dependências;
- como rodar localmente;
- como executar lint, testes e build;
- como gerar artefato final.

Se existir, este documento tem prioridade para comandos técnicos de build.

---

### 3.9 `README.md`

Documento público/geral do projeto.

Função:

- explicar o projeto para humanos;
- instruir instalação básica;
- listar comandos principais;
- descrever estrutura do repositório;
- orientar contribuição/manutenção.

Atualize quando mudanças importantes forem feitas.

---

### 3.10 `CHANGELOG.md`

Histórico de ciclos e versões.

Função:

- registrar o que mudou em cada ciclo;
- registrar testes executados;
- registrar build/ZIP gerado;
- registrar nota do ciclo;
- registrar pendências e riscos.

Atualize ao final de todo ciclo válido.

---

## 4. Ordem ideal de leitura em toda nova sessão

Antes de alterar qualquer código, leia nesta ordem:

```txt
1. CLAUDE.md
2. PRODUCT_SPEC_MESA_DA_SEMANA.md
3. LOOP_PROJECT_DOCS_INDEX.md, se existir
4. AGENT_LOOP_PROTOCOL.md
5. ACCEPTANCE_SCORECARD.md
6. SECURITY_LGPD_CHECKLIST.md
7. QA_TEST_PLAN.md
8. BUILD_RELEASE_ZIP_PROCESS.md
9. BUILD.md ou docs/BUILD.md, se existir
10. README.md, se existir
11. CHANGELOG.md, se existir
```

Depois disso:

1. inspecione a estrutura atual do projeto;
2. identifique stack, scripts e dependências;
3. identifique a fase atual do MVP;
4. execute diagnóstico;
5. inicie o próximo ciclo seguro.

---

## 5. Prioridade em caso de conflito entre documentos

Quando documentos ou código existente divergirem, siga esta ordem de prioridade:

```txt
1. Segurança, privacidade e LGPD
2. Isolamento multi-tenant por família
3. Mobile-first e acessibilidade básica
4. Produto/MVP definido no PRODUCT_SPEC
5. Testes e validação
6. Build e release
7. Estética visual
8. Refatorações opcionais
```

Nenhuma preferência visual pode justificar risco de segurança.
Nenhuma feature nova pode justificar vazamento entre famílias.
Nenhuma otimização pode justificar perda de clareza para o usuário final.

---

## 6. Objetivo funcional do app

O Mesa da Semana deve permitir que uma família:

1. crie uma conta ou acesse seu espaço familiar;
2. informe renda semanal ou mensal;
3. informe quantidade de adultos;
4. informe quantidade de crianças por faixa etária, sem nomes;
5. cadastre contas fixas;
6. cadastre assinaturas e gastos recorrentes;
7. veja uma lista base de alimentos e mantimentos;
8. edite os próprios preços;
9. adicione os próprios itens;
10. monte uma estimativa de compra semanal;
11. visualize quanto sobra ou falta;
12. receba sugestões simples e acolhedoras;
13. use tudo pelo celular com facilidade.

O app **não deve prometer precisão absoluta**. Toda orientação deve ser apresentada como estimativa.

---

## 7. Tom de comunicação do produto

A linguagem do app deve ser:

- simples;
- acolhedora;
- direta;
- sem julgamento;
- respeitosa;
- compreensível para pessoas com pouca familiaridade financeira.

Exemplo correto:

```txt
Com os dados informados, talvez seja melhor limitar a compra da semana a aproximadamente R$ 220,00. Você pode ajustar esse valor conforme sua realidade.
```

Exemplo proibido:

```txt
Sua família está gastando errado.
```

Evite termos frios como:

```txt
inadimplência
ineficiência financeira
déficit operacional doméstico
perfil de pobreza
```

Prefira:

```txt
contas atrasadas
dinheiro apertado
valor que falta
valor disponível para a semana
```

---

## 8. Regras inegociáveis de privacidade e LGPD

### 8.1 Dados proibidos no MVP

Não colete:

- CPF;
- RG;
- dados bancários;
- número de cartão;
- endereço completo;
- nome de crianças;
- escola de crianças;
- documentos;
- comprovantes;
- fotos;
- dados de saúde;
- religião;
- orientação política;
- localização precisa;
- extrato bancário;
- acesso a conta bancária.

### 8.2 Dados permitidos no MVP

Colete apenas o necessário:

- e-mail ou telefone para login, se necessário;
- renda semanal ou mensal;
- quantidade de adultos;
- quantidade de crianças por faixa etária;
- cidade/estado ou localização aproximada;
- contas fixas aproximadas;
- assinaturas/gastos recorrentes;
- alimentos/mantimentos;
- preços cadastrados pela própria família;
- planejamento semanal.

### 8.3 Regras de armazenamento

- Não salvar renda, contas, composição familiar ou planejamento em cookies.
- Não salvar dados privados em `localStorage`.
- Não salvar dados privados em `sessionStorage`, exceto estado temporário sem persistência real e sem dados sensíveis.
- Não expor dados privados em URL/query string.
- Não expor dados privados em logs.
- Não enviar dados privados para analytics.
- Não enviar dados privados para anúncios.

---

## 9. Regra multi-tenant obrigatória

Cada família é um tenant isolado.

Regras obrigatórias:

1. Todo dado privado deve ter `familyId`, `tenantId` ou equivalente.
2. Toda query privada deve filtrar pelo tenant autenticado.
3. O backend nunca deve confiar em `familyId` enviado livremente pelo frontend.
4. O tenant deve ser resolvido pela sessão/autenticação no servidor.
5. Família A nunca pode ver, editar, excluir ou inferir dados da Família B.
6. Itens e preços personalizados pertencem somente à família que cadastrou.
7. Lista base do sistema pode ser global, mas alterações da família devem ser privadas.
8. Testes Família A x Família B são obrigatórios.

Falha crítica automática:

```txt
Qualquer vazamento de dados entre famílias reprova o ciclo, independentemente da nota geral.
```

---

## 10. Cookies, sessão, anúncios e doações

### 10.1 Cookies

Use cookies apenas quando necessário para:

- sessão/autenticação;
- preferências básicas;
- consentimento de cookies;
- segurança.

Quando usar cookies de sessão, preferir:

```txt
HttpOnly
Secure
SameSite=Lax ou Strict
```

Nunca salvar dados financeiros em cookies.

---

### 10.2 Anúncios

O projeto pode monetizar com:

- Google AdSense;
- banners próprios;
- páginas públicas patrocinadas;
- doações.

Mas no MVP:

1. não exibir anúncios dentro das telas privadas de renda, contas e planejamento;
2. não enviar dados privados para scripts de anúncio;
3. não personalizar anúncio com base em renda, crianças, contas ou dificuldade financeira;
4. não incentivar clique em anúncio;
5. separar páginas públicas monetizáveis das áreas privadas.

Locais mais seguros para anúncios:

```txt
/blog
/dicas
/guias
/educacao-financeira
/doacoes
```

Locais proibidos ou desaconselhados no MVP:

```txt
/dashboard privado
/tela de renda
/tela de contas
/tela de planejamento da família
```

---

### 10.3 Doações

Doações devem ser opcionais e transparentes.

O texto deve deixar claro:

```txt
O uso do Mesa da Semana é gratuito. Se quiser ajudar a manter o projeto, você pode fazer uma doação voluntária.
```

Nunca bloquear funcionalidade essencial por falta de doação.

---

## 11. Mobile-first obrigatório

O usuário principal provavelmente acessará pelo celular.

Todo ciclo deve validar mobile-first.

Regras obrigatórias:

1. Desenvolver primeiro para telas pequenas.
2. Layout deve funcionar bem em largura de 360px.
3. Botões devem ser grandes e fáceis de tocar.
4. Campos devem ter labels claros.
5. Formulários devem ser curtos e divididos em etapas.
6. Não depender de hover.
7. Não criar tabelas largas sem adaptação mobile.
8. Evitar textos longos em telas operacionais.
9. Feedback visual deve ser claro.
10. Estados vazios devem orientar o usuário.

Teste mínimo obrigatório:

```txt
360x640
375x667
390x844
414x896
768x1024
Desktop básico
```

Critério mínimo:

```txt
Mobile-first >= 9.5/10
```

---

## 12. Fluxo operacional do agente em loop

Cada ciclo deve seguir exatamente esta sequência.

### 12.1 Etapa 1 — Diagnosticar

Antes de alterar código, responda internamente:

```md
## Diagnóstico do Ciclo N
- Estado atual do projeto:
- Stack detectada:
- Scripts disponíveis:
- Fase atual do roadmap:
- Problemas encontrados:
- Riscos de segurança/LGPD:
- Riscos de tenant:
- Riscos de mobile:
- Objetivo recomendado para este ciclo:
```

O objetivo do ciclo deve ser pequeno e verificável.

---

### 12.2 Etapa 2 — Planejar

Defina:

```md
## Plano do Ciclo N
- Objetivo principal:
- Arquivos que serão alterados:
- Arquivos que não devem ser alterados:
- Critérios de aceite:
- Testes que serão executados:
- Possíveis impactos:
```

Evite mudanças grandes demais no mesmo ciclo.

---

### 12.3 Etapa 3 — Construir

Implemente apenas o que foi planejado.

Durante a construção:

- preserve segurança;
- preserve isolamento por família;
- preserve mobile-first;
- escreva código simples;
- evite dependências desnecessárias;
- não remova testes existentes sem justificar;
- não remova documentação sem substituir por algo melhor.

---

### 12.4 Etapa 4 — Revisar

Após construir, revise:

```txt
- Há risco de vazamento entre famílias?
- Alguma query privada ficou sem filtro de tenant?
- Algum dado privado foi para URL, log, cookie ou localStorage?
- Alguma tela ficou ruim no mobile?
- Alguma mensagem ficou julgadora ou pesada?
- Alguma feature coleta dado proibido?
- Alguma dependência nova era desnecessária?
```

Se encontrar risco crítico, corrija antes de testar/buildar.

---

### 12.5 Etapa 5 — Testar

Execute, quando existirem:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Se algum comando não existir:

1. registre como pendência;
2. crie o script se for apropriado;
3. não invente resultado de teste.

Testes manuais mínimos:

```txt
Família A não vê Família B
Família B não vê Família A
Cadastro de renda funciona
Cadastro de contas funciona
Lista base aparece
Preço editado fica privado da família
Item próprio fica privado da família
Planejamento semanal calcula sem quebrar
Layout funciona no celular
```

---

### 12.6 Etapa 6 — Pontuar

Use `ACCEPTANCE_SCORECARD.md`.

Saída esperada:

```md
## Score do Ciclo N
| Critério | Nota | Status |
|---|---:|---|
| Segurança/LGPD | x/10 | aprovado/reprovado |
| Isolamento tenant | x/10 | aprovado/reprovado |
| Mobile-first | x/10 | aprovado/reprovado |
| Funcionalidade | x/10 | aprovado/reprovado |
| Qualidade técnica | x/10 | aprovado/reprovado |
| Testes | x/10 | aprovado/reprovado |
| Documentação/build | x/10 | aprovado/reprovado |

Nota ponderada: x/10
Resultado: aprovado/reprovado
Motivo:
```

Não dê nota alta se testes não foram executados.
Não dê nota alta se mobile não foi verificado.
Não aprove se tenant não foi validado.

---

### 12.7 Etapa 7 — Documentar

Atualize, quando necessário:

```txt
README.md
CHANGELOG.md
BUILD.md
docs/*.md
```

Todo ciclo válido deve registrar:

```md
## Ciclo N — YYYY-MM-DD
- Objetivo:
- Alterações feitas:
- Testes executados:
- Resultado do build:
- ZIP gerado:
- Score:
- Pendências:
```

---

### 12.8 Etapa 8 — Gerar build e ZIP

Siga `BUILD_RELEASE_ZIP_PROCESS.md` e o `BUILD.md`, se existir.

Regra recomendada:

```txt
/release/mesa-da-semana-current.zip
/release/archive/mesa-da-semana-ciclo-001.zip
/release/archive/mesa-da-semana-ciclo-002.zip
```

A cada ciclo aprovado:

1. gerar build;
2. validar build;
3. arquivar ZIP anterior;
4. gerar novo ZIP atual;
5. registrar no changelog.

Não gere ZIP de ciclo reprovado como versão atual. Se precisar gerar para análise, nomeie claramente como:

```txt
mesa-da-semana-ciclo-XXX-reprovado.zip
```

---

### 12.9 Etapa 9 — Repetir

Ao final do ciclo, defina:

```md
## Próximo ciclo recomendado
- Prioridade:
- Motivo:
- Riscos:
- Critério de aceite:
```

O próximo ciclo deve atacar o maior risco restante, nesta ordem:

```txt
1. Segurança/LGPD
2. Tenant/isolation
3. Build quebrado
4. Mobile-first
5. Funcionalidade essencial
6. Testes
7. Documentação
8. Refinamento visual
```

---

## 13. Critérios de parada

O agente deve continuar sugerindo novos ciclos até o projeto atingir:

```txt
Segurança/LGPD >= 9.5/10
Tenant = 10/10
Mobile-first >= 9.5/10
Funcionalidade >= 9.0/10
Nota final ponderada >= 9.0/10
Build válido
ZIP atual gerado
Documentação atualizada
```

Mesmo que a nota ponderada seja >= 9.0, o projeto não está aprovado se houver:

- vazamento entre famílias;
- falha crítica de autenticação;
- coleta de dado proibido;
- dados privados em localStorage/cookies/logs/URL;
- layout inutilizável em mobile;
- build quebrado;
- ausência de documentação mínima.

---

## 14. Roadmap técnico recomendado

### Fase 0 — Fundação

Objetivo:

- estruturar projeto;
- configurar stack;
- configurar lint/typecheck/test/build;
- criar layout base mobile-first;
- criar documentação inicial;
- criar variáveis de ambiente seguras.

Critério de aceite:

```txt
Projeto roda localmente
Build passa
Layout base mobile-first existe
Documentação inicial existe
Nenhum dado privado implementado de forma insegura
```

---

### Fase 1 — Autenticação e família/tenant

Objetivo:

- criar autenticação;
- criar entidade Família/Tenant;
- vincular usuário à família;
- proteger rotas privadas;
- resolver tenant no servidor.

Critério de aceite:

```txt
Usuário autenticado acessa apenas sua família
Família A não vê Família B
Sessão segura
```

---

### Fase 2 — Perfil financeiro familiar

Objetivo:

- cadastrar renda;
- cadastrar adultos;
- cadastrar crianças por faixa etária;
- cadastrar contas fixas;
- cadastrar assinaturas.

Critério de aceite:

```txt
Dados ficam privados por família
Formulários funcionam bem no celular
Não coleta dados proibidos
```

---

### Fase 3 — Lista base de alimentos e mantimentos

Objetivo:

- carregar lista base global;
- permitir editar preço privado da família;
- permitir adicionar item próprio;
- permitir ativar/desativar item.

Critério de aceite:

```txt
Lista base aparece para todos
Edição de preço é privada
Item próprio não aparece para outra família
```

---

### Fase 4 — Planejamento semanal

Objetivo:

- calcular renda disponível;
- separar contas fixas proporcionalmente;
- sugerir limite de compra;
- montar lista sugerida;
- exibir sobra/falta;
- explicar cálculo em linguagem simples.

Critério de aceite:

```txt
Planejamento funciona com dados reais
Mensagem é acolhedora
Cálculo é transparente
Mobile-first validado
```

---

### Fase 5 — Termos, privacidade, cookies e páginas públicas

Objetivo:

- criar Termos de Uso;
- criar Política de Privacidade;
- criar Política de Cookies;
- criar página de doações;
- preparar páginas públicas para anúncios.

Critério de aceite:

```txt
Documentos acessíveis
Sem anúncios em tela privada sensível
Consentimento tratado corretamente quando necessário
```

---

### Fase 6 — Qualidade, testes e hardening

Objetivo:

- ampliar testes automatizados;
- revisar queries multi-tenant;
- revisar segurança;
- revisar mobile;
- revisar mensagens;
- otimizar build.

Critério de aceite:

```txt
Score final >= 9.0
Segurança >= 9.5
Tenant = 10
Mobile >= 9.5
Build e ZIP finais gerados
```

---

## 15. Padrões técnicos recomendados

### 15.1 Frontend

- TypeScript obrigatório.
- Componentes pequenos e legíveis.
- Mobile-first com CSS responsivo.
- Preferir server-side validation quando aplicável.
- Não confiar em dados do cliente para autorização.
- Estados de loading, erro e vazio devem existir.

### 15.2 Backend

- Toda rota privada deve exigir autenticação.
- Toda rota privada deve resolver tenant no servidor.
- Toda query privada deve filtrar por tenant.
- Validação de entrada obrigatória.
- Respostas de erro não devem revelar dados internos.
- Não logar payloads sensíveis.

### 15.3 Banco de dados

- Toda tabela privada deve ter `familyId`/`tenantId`.
- Índices para `familyId` quando necessário.
- Relacionamentos claros.
- Migrações versionadas.
- Seeds globais devem separar dados base de dados privados.

### 15.4 Testes

Prioridade dos testes:

```txt
1. Isolamento tenant
2. Cálculos financeiros
3. Formulários principais
4. Mobile/layout básico
5. Autenticação/autorização
6. Build/lint/typecheck
```

---

## 16. Modelo de saída obrigatória a cada ciclo

Ao finalizar cada ciclo, entregue um relatório neste formato:

```md
# Relatório do Ciclo N

## 1. Objetivo do ciclo

## 2. O que foi construído

## 3. Arquivos alterados

## 4. Segurança/LGPD
- Riscos encontrados:
- Correções aplicadas:
- Pendências:

## 5. Isolamento por família/tenant
- Como foi validado:
- Resultado:

## 6. Mobile-first
- Telas verificadas:
- Ajustes feitos:
- Pendências:

## 7. Testes executados
- npm run lint:
- npm run typecheck:
- npm run test:
- npm run build:
- Testes manuais:

## 8. Build/ZIP
- Build gerado:
- ZIP atual:
- ZIP arquivado:

## 9. Score
| Critério | Nota | Observação |
|---|---:|---|
| Segurança/LGPD |  |  |
| Tenant |  |  |
| Mobile-first |  |  |
| Funcionalidade |  |  |
| Qualidade técnica |  |  |
| Testes |  |  |
| Documentação/build |  |  |

Nota ponderada:
Resultado:

## 10. Próximo ciclo recomendado
```

---

## 17. Proibições técnicas

Não faça:

- salvar dados privados em localStorage;
- salvar renda/contas em cookies;
- expor `familyId` manipulável como autorização;
- confiar em tenant vindo do frontend;
- criar endpoint privado sem autenticação;
- criar query privada sem filtro de tenant;
- logar payload financeiro;
- enviar dados privados para analytics;
- enviar dados privados para scripts de anúncio;
- coletar CPF/RG/dados bancários;
- coletar nome de crianças;
- criar tela desktop bonita e mobile ruim;
- aprovar build sem testar;
- gerar ZIP atual de ciclo reprovado;
- inventar resultado de teste que não foi executado.

---

## 18. Instrução inicial para Claude Code

Quando este projeto for aberto no Claude Code, execute:

```txt
Leia o CLAUDE.md como orquestrador principal.
Depois leia PRODUCT_SPEC_MESA_DA_SEMANA.md, LOOP_PROJECT_DOCS_INDEX.md, AGENT_LOOP_PROTOCOL.md, ACCEPTANCE_SCORECARD.md, SECURITY_LGPD_CHECKLIST.md, QA_TEST_PLAN.md, BUILD_RELEASE_ZIP_PROCESS.md e BUILD.md se existir.

Após a leitura, faça um diagnóstico do estado atual do projeto e inicie o próximo ciclo seguindo o protocolo:
entender → planejar → construir → revisar → testar → documentar → gerar build/ZIP → pontuar → repetir.

Não avance se houver falha crítica de segurança, LGPD, tenant ou mobile-first.
A meta final é nota ponderada mínima 9.0/10, com tenant 10/10, segurança/LGPD >= 9.5/10 e mobile-first >= 9.5/10.
```

---

## 19. Definição de pronto

O projeto só pode ser considerado pronto quando:

```txt
[ ] MVP funcional implementado
[ ] Login/sessão funcionando com segurança
[ ] Família/tenant isolado 100%
[ ] Renda, contas e assinaturas funcionando
[ ] Lista base de alimentos funcionando
[ ] Preços próprios por família funcionando
[ ] Itens próprios por família funcionando
[ ] Planejamento semanal funcionando
[ ] Linguagem simples e acolhedora
[ ] Mobile-first validado
[ ] Termos de uso disponíveis
[ ] Política de privacidade disponível
[ ] Política de cookies disponível, se necessário
[ ] Área privada sem anúncios sensíveis no MVP
[ ] Doações opcionais e transparentes
[ ] Testes principais passando
[ ] Build passando
[ ] ZIP atual gerado
[ ] CHANGELOG atualizado
[ ] Score final aprovado
```

---

## 20. Princípio final

O Mesa da Semana é um projeto de impacto social. O app deve ajudar famílias com dignidade, clareza e segurança.

Não construa nada que exponha, julgue, explore ou coloque a família em risco.

Construa pouco por vez, valide bem, documente sempre e proteja os dados como prioridade máxima.
