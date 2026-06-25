# SECURITY_LGPD_CHECKLIST.md — Segurança, Privacidade e LGPD

Projeto: **Mesa da Semana**

Este documento define regras obrigatórias de segurança e privacidade para o desenvolvimento.

---

## 1. Dados permitidos no MVP

Coletar apenas o necessário:

- e-mail ou telefone para login, se necessário;
- senha com hash seguro, se houver autenticação própria;
- renda semanal ou mensal;
- quantidade de adultos;
- quantidade de crianças por faixa etária, sem nomes;
- contas fixas aproximadas;
- assinaturas/gastos recorrentes;
- cidade/estado ou localização aproximada;
- itens e preços cadastrados pela família;
- preferências de planejamento.

---

## 2. Dados proibidos no MVP

Não coletar:

- CPF;
- RG;
- dados bancários;
- número de cartão;
- endereço completo;
- nomes de crianças;
- escola de crianças;
- documentos;
- fotos de documentos;
- comprovantes;
- dados de saúde;
- religião;
- orientação política;
- dados de localização precisa;
- extrato bancário;
- acesso a conta bancária.

Se algum dado proibido for solicitado por uma feature futura, a feature deve ser bloqueada até revisão jurídica/técnica.

---

## 3. Classificação dos dados

### Público

- páginas educativas;
- textos de dicas;
- termos de uso;
- política de privacidade;
- política de cookies;
- página de doações.

### Privado da família

- renda;
- contas;
- composição familiar;
- preços editados;
- itens próprios;
- planejamento semanal;
- histórico de compras;
- alertas financeiros.

### Sensível operacionalmente

Mesmo que nem todo dado seja “sensível” no sentido jurídico estrito, para este projeto devem ser tratados como sensíveis na prática:

- renda;
- contas;
- composição familiar;
- número de crianças;
- dificuldade financeira;
- hábitos de compra.

---

## 4. Regras obrigatórias de tenant/família

- Todo registro privado deve ter `family_id` ou `tenant_id`.
- O backend deve obter o `family_id` a partir da sessão/autenticação.
- O frontend não deve ter poder de escolher livremente qual família acessar.
- Todas as queries privadas devem filtrar por família autenticada.
- Operações de update/delete devem validar propriedade do registro.
- IDs públicos ou previsíveis não podem permitir acesso cruzado.
- Não implementar painel administrativo com acesso a dados privados sem necessidade real e logs de auditoria.

Exemplo de regra:

```txt
Usuário autenticado pertence à family_id=abc.
Qualquer leitura, escrita, edição ou exclusão deve ser limitada à family_id=abc.
```

---

## 5. Cookies e armazenamento local

Permitido:

- cookie de sessão seguro;
- cookie de consentimento;
- cookie de preferência visual não sensível.

Obrigatório para cookie de sessão:

```txt
HttpOnly
Secure em produção
SameSite=Lax ou Strict, conforme arquitetura
expiração adequada
```

Proibido:

- renda em cookie;
- contas em cookie;
- token sensível em localStorage;
- planejamento financeiro em localStorage;
- composição familiar em localStorage;
- dados privados em query string.

---

## 6. Logs

Não logar:

- renda;
- contas;
- preços cadastrados pela família;
- nomes/e-mails completos sem necessidade;
- senha;
- token;
- cookies;
- composição familiar;
- payload completo de formulários.

Logs permitidos:

```txt
[INFO] planejamento gerado com sucesso para family_id mascarado
[WARN] tentativa de acesso negada por escopo de família
[ERROR] falha genérica ao salvar planejamento
```

Preferir mascarar identificadores:

```txt
family_id=***a91
user_id=***f23
```

---

## 7. Anúncios, analytics e doações

### Anúncios

No MVP:

- anúncios podem existir em páginas públicas educativas;
- evitar anúncios dentro do dashboard privado;
- nunca enviar dados de renda/contas para scripts de anúncio;
- não incentivar clique em anúncios;
- não prometer benefício em troca de clique.

### Analytics

Pode medir:

- pageview público;
- clique em botão de doação;
- conclusão de fluxo sem payload privado.

Não medir:

- renda digitada;
- valor de contas;
- composição familiar;
- itens comprados;
- planejamento detalhado.

### Doações

A página de doação deve deixar claro:

- o uso do app é gratuito;
- a doação é opcional;
- doar não altera acesso às funcionalidades básicas;
- a plataforma não oferece consultoria financeira formal.

---

## 8. Frases obrigatórias em áreas sensíveis

Usar comunicação simples:

```txt
Este sistema oferece uma sugestão de organização. Ele não substitui orientação profissional financeira, social, jurídica ou nutricional.
```

```txt
Os valores são cadastrados por você e podem variar conforme mercado, cidade e momento da compra.
```

```txt
Você pode ajustar os preços e itens conforme a realidade da sua família.
```

---

## 9. Checklist obrigatório antes de publicar

```md
## Checklist Segurança/LGPD

- [ ] Não coleta CPF/RG/dados bancários
- [ ] Não coleta nome de crianças
- [ ] Dados privados têm family_id/tenant_id
- [ ] Backend valida escopo por família
- [ ] Teste Família A/B aprovado
- [ ] Senhas com hash seguro, se aplicável
- [ ] Cookies de sessão seguros
- [ ] Dados sensíveis não estão em localStorage
- [ ] Dados sensíveis não aparecem em URL
- [ ] Dados sensíveis não aparecem em logs
- [ ] Política de Privacidade disponível
- [ ] Termos de Uso disponíveis
- [ ] Política de Cookies disponível
- [ ] Consentimento de cookies em páginas públicas com tracking/anúncios
- [ ] Anúncios não aparecem em tela privada crítica no MVP
- [ ] Doação é opcional e transparente
```

---

## 10. Falhas críticas

Qualquer item abaixo reprova o ciclo:

- vazamento entre famílias;
- senha/token exposto;
- dados financeiros em URL;
- dados privados em analytics/anúncio;
- coleta de dado proibido sem justificativa;
- ausência de filtro por família em rota privada;
- painel admin acessando dados privados sem controle;
- build público contendo `.env` ou segredo.
