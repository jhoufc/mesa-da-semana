# QA_TEST_PLAN.md — Plano de Testes Manual e Automatizado

Projeto: **Mesa da Semana**

Este documento orienta o agente a testar o app a cada ciclo.

---

## 1. Princípios de teste

O app lida com dados financeiros familiares. Portanto, os testes devem priorizar:

1. Isolamento entre famílias.
2. Segurança de sessão.
3. Precisão mínima dos cálculos.
4. Usabilidade mobile.
5. Clareza para pessoas com baixa familiaridade digital.

---

## 2. Comandos padrão

Executar quando existirem no projeto:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Se algum comando não existir, o agente deve:

1. informar que não existe;
2. criar o script se fizer sentido;
3. ou registrar como pendência técnica.

---

## 3. Teste manual obrigatório: multi-tenant

### Cenário A — Família A não vê Família B

1. Criar usuário/família A.
2. Cadastrar renda da família A.
3. Cadastrar contas da família A.
4. Editar preço de arroz na família A.
5. Adicionar item próprio na família A.
6. Fazer logout.
7. Criar usuário/família B.
8. Verificar se a família B não vê:
   - renda da família A;
   - contas da família A;
   - preços editados pela família A;
   - itens próprios da família A;
   - planejamento da família A.

Resultado esperado:

```txt
A família B só vê a lista base inicial e os próprios dados.
Nenhum dado da família A aparece.
```

Falha crítica:

```txt
Qualquer dado da família A aparecer para a família B.
```

---

## 4. Teste manual obrigatório: planejamento financeiro

### Cenário B — Família com renda semanal

Dados de teste:

```txt
Renda semanal: R$ 500,00
Adultos: 2
Crianças 0-3: 1
Crianças 4-10: 1
Crianças 11-16: 0
Luz mensal: R$ 160,00
Água mensal: R$ 80,00
Internet mensal: R$ 100,00
Celular mensal: R$ 60,00
Assinaturas não essenciais: R$ 39,90
```

Validar:

- sistema calcula reserva proporcional semanal das contas;
- sistema separa gastos essenciais e não essenciais;
- sistema sugere limite seguro para compra semanal;
- sistema alerta se a compra planejada passar do orçamento;
- sistema não julga a família, apenas orienta.

---

## 5. Teste manual obrigatório: lista de alimentos

Validar:

- lista base carrega automaticamente para nova família;
- família consegue alterar preço sem afetar outras famílias;
- família consegue adicionar item próprio;
- família consegue remover/ocultar item próprio;
- item base não some globalmente para outras famílias;
- preços aceitam formato brasileiro;
- valores negativos são bloqueados;
- campos obrigatórios são validados.

---

## 6. Teste manual obrigatório: mobile-first

Testar em larguras:

```txt
360px
375px
390px
414px
768px
```

Validar:

- não há scroll horizontal;
- botões são fáceis de tocar;
- textos não cortam;
- inputs ocupam largura adequada;
- cards são legíveis;
- menu funciona;
- modais não quebram;
- gráficos ou tabelas, se existirem, viram cards em mobile;
- fluxo principal pode ser concluído no celular.

---

## 7. Teste de estados vazios

Validar telas quando:

- família ainda não cadastrou renda;
- família ainda não cadastrou contas;
- família ainda não editou preços;
- lista de itens está vazia;
- planejamento ainda não foi gerado;
- erro de conexão ocorre;
- sessão expira.

Cada estado vazio deve orientar o usuário com frase simples e ação clara.

Exemplo:

```txt
Você ainda não cadastrou sua renda.
Cadastre quanto entra por semana para começarmos a organizar sua compra.
[Cadastrar renda]
```

---

## 8. Teste de segurança básica

Validar:

- rotas privadas exigem login;
- usuário deslogado não acessa dashboard;
- usuário não consegue alterar `family_id` no frontend para acessar outra família;
- API valida família pelo usuário autenticado;
- dados sensíveis não aparecem no console;
- dados sensíveis não aparecem em URL;
- senha não aparece em log;
- token não aparece em HTML final;
- headers de segurança existem, quando aplicável.

---

## 9. Teste de cookies e anúncios

Páginas públicas com anúncios/tracking:

- devem exibir banner de cookies/consentimento quando necessário;
- devem possuir link para Política de Privacidade;
- devem possuir link para Política de Cookies;
- não devem receber dados financeiros privados.

Telas privadas:

- não devem exibir anúncios comportamentais no MVP;
- não devem enviar renda/contas/planejamento para analytics;
- não devem permitir script de anúncio acessar dados da família.

---

## 10. Checklist final por ciclo

```md
## QA do Ciclo N

### Automatizado
- [ ] npm run lint
- [ ] npm run typecheck
- [ ] npm run test
- [ ] npm run build

### Manual
- [ ] Multi-tenant Família A/B
- [ ] Cadastro de renda
- [ ] Cadastro de contas
- [ ] Lista base de alimentos
- [ ] Edição de preços próprios
- [ ] Geração de sugestão semanal
- [ ] Mobile 360px
- [ ] Mobile 390px
- [ ] Estado vazio
- [ ] Logout/sessão
- [ ] Sem dados sensíveis em console/log

### Resultado
- Status:
- Problemas encontrados:
- Correções feitas:
- Pendências:
```
