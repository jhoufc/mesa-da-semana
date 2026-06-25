# ACCEPTANCE_SCORECARD.md — Critérios de Aceite e Nota Final

Projeto: **Mesa da Semana**

Este documento define a pontuação final esperada para considerar o projeto pronto para uso real.

---

## 1. Nota final mínima

O projeto só pode ser considerado pronto quando atingir:

- **Nota final ponderada:** mínimo **9.0/10**
- **Segurança/LGPD:** mínimo **9.5/10**
- **Isolamento por família/tenant:** obrigatório **10/10**
- **Mobile-first:** mínimo **9.5/10**
- **Funcionalidade principal:** mínimo **9.0/10**

Se qualquer critério crítico falhar, o ciclo deve ser reprovado mesmo que a nota geral seja alta.

---

## 2. Pesos da nota final

| Critério | Peso |
|---|---:|
| Segurança, privacidade e LGPD | 25% |
| Isolamento por família/tenant | 20% |
| Funcionalidade principal | 20% |
| Mobile-first e UX simples | 15% |
| Qualidade técnica e manutenção | 10% |
| Testes e validações | 5% |
| Documentação e build/ZIP | 5% |

---

## 3. Critérios detalhados

### 3.1 Segurança, privacidade e LGPD — peso 25%

Nota 10 exige:

- Não coletar CPF, RG, dados bancários, documentos ou nomes de crianças.
- Coletar somente dados necessários para planejamento familiar.
- Não expor renda, contas, composição familiar ou preços em logs.
- Cookies apenas para sessão/preferências/consentimento, quando necessário.
- Nenhum dado sensível salvo em localStorage.
- Sessão segura com cookies `HttpOnly`, `Secure` e `SameSite`, se aplicável.
- Política de privacidade e termos disponíveis em linguagem simples.
- Consentimento de cookies em páginas públicas com anúncios/tracking.
- Controle de exclusão de conta/dados planejado ou implementado.
- Princípio de minimização de dados aplicado.

Falha crítica automática:

- vazamento de dados privados;
- segredo no frontend;
- senha sem hash;
- token salvo de forma insegura;
- exposição de dados financeiros em URL, log, analytics ou anúncio.

### 3.2 Isolamento por família/tenant — peso 20%

Nota 10 exige:

- Todo dado privado possui `family_id` ou `tenant_id`.
- Todas as queries privadas filtram por família autenticada.
- Backend nunca confia no `family_id` enviado livremente pelo frontend.
- Teste manual com Família A e Família B prova isolamento.
- Usuário de uma família não consegue acessar item, conta, preço ou planejamento de outra.
- IDs previsíveis não permitem acesso cruzado.

Falha crítica automática:

- Família A vê, edita, apaga ou infere qualquer dado da Família B.

### 3.3 Funcionalidade principal — peso 20%

Nota 10 exige:

- Cadastro/login ou fluxo de acesso familiar funcional.
- Criação/edição de perfil financeiro da família.
- Cadastro de adultos e crianças por faixa etária.
- Cadastro de renda semanal/mensal.
- Cadastro de contas fixas.
- Lista inicial de alimentos/mantimentos carregada automaticamente.
- Família consegue editar preços próprios.
- Família consegue adicionar/remover itens próprios.
- Sistema gera sugestão de organização semanal.
- Sistema mostra alerta de orçamento estourado.
- Sistema diferencia essencial e não essencial.
- Estados vazios funcionam bem.

### 3.4 Mobile-first e UX simples — peso 15%

Nota 10 exige:

- Todas as telas principais funcionam muito bem em 360px de largura.
- Botões grandes e fáceis de tocar.
- Textos simples, humanos e sem linguagem técnica.
- Fluxo guiado, com poucos campos por tela.
- Dashboard fácil de entender.
- Cores com bom contraste.
- Nenhuma tabela larga quebrando no celular.
- Formulários com máscara/validação amigável.
- Feedback visual claro: sucesso, erro, carregando, vazio.
- App utilizável por pessoas com baixa familiaridade digital.

### 3.5 Qualidade técnica e manutenção — peso 10%

Nota 10 exige:

- Código organizado por domínio.
- Validação no frontend e backend.
- Componentes reutilizáveis.
- Nomes claros.
- Sem duplicação excessiva.
- Sem dependências desnecessárias.
- Configuração por `.env`.
- Erros tratados.
- Migrações/versionamento do banco, se aplicável.

### 3.6 Testes e validações — peso 5%

Nota 10 exige:

- Build executado com sucesso.
- Lint sem erro crítico.
- Typecheck sem erro crítico.
- Testes essenciais executados.
- Teste manual multi-tenant documentado.
- Teste mobile documentado.

### 3.7 Documentação e build/ZIP — peso 5%

Nota 10 exige:

- README atualizado.
- CHANGELOG atualizado.
- Variáveis de ambiente documentadas.
- Processo de build descrito.
- ZIP gerado no local correto.
- ZIP anterior substituído ou arquivado conforme regra do projeto.
- Pendências conhecidas registradas.

---

## 4. Gate de aprovação por ciclo

Um ciclo só pode ser aprovado se:

- Build passa.
- Nenhuma falha crítica de segurança.
- Nenhuma falha crítica de tenant.
- Mobile principal testado.
- Changelog atualizado.
- Score do ciclo registrado.

---

## 5. Classificação da maturidade

| Nota final | Status |
|---:|---|
| 0 a 5.9 | Protótipo inseguro/incompleto |
| 6.0 a 7.4 | MVP frágil |
| 7.5 a 8.4 | MVP funcional, ainda não ideal para público real |
| 8.5 a 8.9 | Candidato a beta fechado |
| 9.0 a 9.4 | Beta público controlado |
| 9.5 a 10 | Pronto para uso público inicial |

---

## 6. Meta final recomendada

Para o Mesa da Semana, a meta final antes de publicar deve ser:

```txt
Segurança/LGPD: 9.5/10 ou mais
Isolamento por família: 10/10
Funcionalidade: 9.0/10 ou mais
Mobile-first: 9.5/10 ou mais
UX simples: 9.0/10 ou mais
Nota final ponderada: 9.0/10 ou mais
```

Nenhum critério de monetização pode reduzir privacidade, performance mobile ou clareza para a família.
