# Mesa da Semana — Especificação do Produto e Guia para Agentes de IA

> Documento base para desenvolvimento assistido por agentes como Claude Code, Cursor, Copilot ou outros agentes de engenharia.
>
> Objetivo: construir um site gratuito que ajude famílias de baixa renda a organizar a renda, contas e compras essenciais da semana, com forte proteção de dados, isolamento por família e monetização ética por anúncios e doações.

---

## 1. Visão do Produto

O **Mesa da Semana** é uma aplicação web simples, gratuita e privada para ajudar famílias a responder uma pergunta prática:

> “Com o dinheiro que entrou esta semana, quanto posso separar para contas, mercado e necessidades básicas sem me perder?”

A aplicação não deve depender de preços externos. Ela já começa com uma lista base de alimentos, produtos de higiene e mantimentos, mas cada família cadastra e atualiza seus próprios preços conforme a realidade do mercado onde compra.

O sistema deve gerar sugestões de organização financeira, planejamento de compras semanais, alertas de gastos fixos e recomendações simples de economia doméstica.

---

## 2. Princípios do Projeto

1. **Gratuito para famílias**
   - Nenhuma cobrança para uso básico.
   - Monetização apenas por anúncios, banners próprios e doações.

2. **Privacidade antes de funcionalidade**
   - Dados financeiros e familiares nunca devem aparecer para outra família.
   - Cada família é um tenant isolado.
   - Não coletar CPF, RG, endereço completo, dados bancários ou nome de crianças.

3. **Simplicidade extrema**
   - O público pode ter baixa familiaridade com tecnologia.
   - Interfaces devem ser simples, com linguagem acessível.
   - Evitar termos técnicos como “tenant”, “perfil orçamentário”, “alocação percentual” na UI final.

4. **Orientação, não julgamento**
   - O sistema deve ajudar, não envergonhar.
   - Evitar frases como “você gastou errado”.
   - Usar linguagem como “talvez seja possível ajustar”, “esse gasto está pesando na semana”, “vamos tentar organizar juntos”.

5. **Sem promessa financeira absoluta**
   - O sistema não garante que a família conseguirá pagar tudo.
   - Ele oferece estimativas e sugestões.
   - A UI deve deixar claro que os valores dependem dos preços cadastrados pela própria família.

---

## 3. Escopo Inicial do MVP

### 3.1 O que o MVP deve fazer

- Cadastro de família/conta.
- Login seguro.
- Onboarding simples da família.
- Registro de renda semanal ou mensal.
- Cadastro de contas fixas.
- Cadastro de assinaturas e gastos recorrentes.
- Cadastro de quantidade de adultos e crianças por faixa etária.
- Lista inicial de alimentos e mantimentos.
- Permitir que a família edite preço, unidade e prioridade dos itens.
- Permitir que a família adicione seus próprios itens.
- Gerar sugestão de divisão do dinheiro da semana.
- Gerar sugestão de compra semanal com base no orçamento disponível.
- Mostrar alertas simples sobre gastos fixos e assinaturas.
- Permitir exportar ou excluir dados da família.
- Tela pública de política de privacidade, termos de uso e cookies.
- Consentimento de cookies antes de carregar analytics/anúncios personalizados.

### 3.2 O que fica fora do MVP

- Integração com supermercados.
- Consulta automática de preços externos.
- Consulta de CPF, CadÚnico ou benefícios sociais.
- Diagnóstico nutricional profissional.
- Recomendação médica, jurídica ou contábil.
- Marketplace, checkout ou venda de cesta básica.
- Compartilhamento público de dados da família.
- Ranking de famílias ou comparação pública.

---

## 4. Nome, Posicionamento e Tom

### 4.1 Nome provisório

**Mesa da Semana**

### 4.2 Frase principal

> Organize o dinheiro da semana, planeje a compra do mercado e cuide melhor da sua família.

### 4.3 Tom da interface

- Acolhedor.
- Simples.
- Direto.
- Sem linguagem de banco.
- Sem linguagem de consultoria financeira.
- Com foco em sobrevivência, cuidado e organização.

Exemplos de microcopy:

- “Vamos organizar o que entrou esta semana.”
- “Agora vamos separar o que precisa ser pago.”
- “Com base nos preços que você cadastrou, esta compra cabe melhor no seu orçamento.”
- “Esse valor é uma sugestão. Ajuste conforme sua realidade.”
- “Você pode mudar os preços quando quiser.”

---

## 5. Personas

### 5.1 Pessoa responsável pela casa

Pessoa que administra a renda da família, geralmente com pouco tempo e orçamento apertado.

Necessidades:

- Saber quanto pode gastar no mercado.
- Não esquecer contas.
- Evitar se perder entre salário, bicos, benefícios e contas.
- Comprar o básico sem passar do orçamento.

### 5.2 Voluntário/igreja/ONG

Pessoa ou instituição que quer orientar famílias, sem acessar dados sensíveis indevidamente.

Necessidades:

- Divulgar a ferramenta.
- Ensinar famílias a usar.
- Não ter acesso automático aos dados privados das famílias.
- Usar materiais públicos e educativos.

### 5.3 Administrador do sistema

Pessoa responsável pela manutenção técnica e conteúdo público.

Necessidades:

- Gerenciar lista base de itens.
- Gerenciar banners próprios.
- Ver métricas agregadas e anônimas.
- Nunca acessar dados pessoais sem motivo legítimo, autorização e trilha de auditoria.

---

## 6. Dados Coletados

### 6.1 Dados permitidos no MVP

Dados de conta:

- Nome do responsável ou apelido.
- E-mail.
- Senha criptografada ou autenticação via provedor.
- Cidade e estado, opcional.
- CEP aproximado, opcional, preferencialmente sem salvar endereço completo.

Dados familiares:

- Quantidade de adultos.
- Quantidade de crianças de 0 a 3 anos.
- Quantidade de crianças de 4 a 10 anos.
- Quantidade de crianças de 11 a 16 anos.

Dados financeiros:

- Renda semanal.
- Renda mensal.
- Rendas extras.
- Contas fixas: luz, água, gás, aluguel, internet, celular etc.
- Assinaturas: streaming, aplicativos, planos etc.
- Dívidas ou parcelas, se a família quiser cadastrar.

Dados de compras:

- Itens usados pela família.
- Preços cadastrados pela própria família.
- Quantidade sugerida/comprada.
- Mercado/local de compra, opcional.

Consentimentos:

- Aceite dos termos.
- Aceite da política de privacidade.
- Preferências de cookies.
- Consentimento para anúncios personalizados, se usados.

### 6.2 Dados que NÃO devem ser coletados no MVP

- CPF.
- RG.
- Data de nascimento completa.
- Nome de crianças.
- Escola das crianças.
- Endereço completo.
- Dados bancários.
- Chave Pix da família.
- Fotos de documentos.
- Comprovantes de renda.
- Cupom fiscal com CPF.
- Dados de saúde.
- Religião.
- Filiação política.
- Dados biométricos.

### 6.3 Regra sobre crianças e adolescentes

A aplicação pode armazenar apenas **quantidade por faixa etária**, nunca nome, documento, escola, foto, rotina, saúde ou localização precisa de crianças.

Exemplo permitido:

```txt
Crianças de 0 a 3 anos: 1
Crianças de 4 a 10 anos: 2
Crianças de 11 a 16 anos: 0
```

Exemplo proibido no MVP:

```txt
Nome: Ana Clara
Idade: 7
Escola: Escola X
Endereço: Rua Y
```

---

## 7. Multi-Tenancy e Isolamento por Família

### 7.1 Conceito

Cada família é um tenant. Todos os dados financeiros, itens, preços, contas e planos devem estar vinculados a um `family_id`.

A aplicação nunca deve retornar dados de outra família, mesmo por erro de frontend.

### 7.2 Regras obrigatórias

- Toda tabela privada deve ter `family_id`.
- Toda consulta privada deve filtrar por `family_id` no backend.
- Não confiar no `family_id` enviado pelo frontend.
- O `family_id` deve vir da sessão autenticada.
- IDs devem ser UUID, não IDs sequenciais expostos.
- Ativar Row Level Security se usar Supabase/Postgres.
- Testar tentativa de acesso cruzado entre famílias.

### 7.3 Nunca fazer

- Não passar `family_id` editável na URL para páginas privadas.
- Não buscar dados no frontend e filtrar depois.
- Não usar `localStorage` para dados financeiros.
- Não salvar dados privados em cookies legíveis por JavaScript.
- Não permitir que admin visualize dados privados sem trilha de auditoria.

### 7.4 Cookies e sessão

Cookies permitidos:

- Cookie de sessão seguro.
- Preferências de cookies.
- Preferências simples de interface.

Regras:

- Sessão em cookie `HttpOnly`, `Secure`, `SameSite=Lax` ou `SameSite=Strict`.
- Não salvar renda, contas, lista de compra ou preços em cookies.
- Não salvar token JWT em `localStorage`.
- Não carregar scripts de analytics ou publicidade personalizada antes do consentimento, quando exigido.

---

## 8. Segurança

### 8.1 Autenticação

MVP recomendado:

- E-mail e senha com senha forte.
- Recuperação de senha segura.
- Verificação de e-mail opcional, mas recomendada.
- OAuth Google opcional.

Regras:

- Senhas nunca devem ser salvas em texto puro.
- Usar provedor de autenticação confiável ou hashing forte, como Argon2/bcrypt.
- Rate limit em login, cadastro e recuperação de senha.
- Bloquear enumeração de e-mails.

### 8.2 Autorização

Papéis iniciais:

- `family_owner`: responsável principal pela família.
- `family_member`: membro autorizado da mesma família.
- `system_admin`: administração técnica, sem acesso padrão aos dados privados.

Regras:

- `family_owner` pode editar perfil, renda, contas, itens e excluir dados.
- `family_member` pode editar compras e preços se autorizado.
- `system_admin` gerencia lista base, conteúdo público e banners próprios.
- `system_admin` não deve conseguir abrir dashboard financeiro de família por padrão.

### 8.3 Logs

Não registrar em logs:

- Renda.
- Gastos.
- Lista completa de compras.
- E-mail em payloads desnecessários.
- Tokens.
- Cookies.
- Senhas.

Logs permitidos:

- ID técnico da requisição.
- Erro técnico sanitizado.
- Timestamp.
- Endpoint.
- Status HTTP.
- ID anônimo da família, se necessário para debug, sem expor conteúdo.

### 8.4 Medidas técnicas mínimas

- HTTPS obrigatório.
- Helmet ou headers equivalentes.
- CSP configurada.
- Rate limiting.
- Validação de entrada com Zod ou biblioteca equivalente.
- Sanitização de campos textuais.
- Proteção CSRF quando aplicável.
- Backups protegidos.
- Ambiente `.env` seguro.
- Nenhum segredo no repositório.
- Auditoria de dependências.
- Separação de ambientes: local, staging e produção.

---

## 9. LGPD e Privacidade

> Este documento não substitui revisão jurídica. O app deve ser construído com privacidade desde a arquitetura e passar por validação jurídica antes da produção pública.

### 9.1 Bases de tratamento sugeridas

Para o MVP, mapear os tratamentos assim:

| Finalidade | Dados | Base sugerida | Observação |
|---|---|---|---|
| Criar conta e autenticar | nome/apelido, e-mail, senha | execução do serviço | necessário para entregar a aplicação |
| Organizar finanças da família | renda, contas, gastos, preços | execução do serviço | dado inserido voluntariamente pelo usuário |
| Segurança e prevenção a abuso | logs técnicos, IP, eventos de segurança | legítimo interesse ou obrigação legal | manter minimização |
| Cookies essenciais | sessão e segurança | execução do serviço | não dependem de consentimento para funcionar |
| Analytics opcional | eventos agregados | consentimento ou legítimo interesse, avaliar | preferir anonimização |
| Anúncios personalizados | cookies/publicidade | consentimento | carregar somente após aceite quando aplicável |
| Doações | nome/e-mail do doador, transação | execução/obrigação legal | se houver gateway externo, informar na política |

### 9.2 Direitos do titular

A aplicação deve ter uma tela em `Configurações > Privacidade` com:

- Ver meus dados.
- Corrigir meus dados.
- Exportar meus dados.
- Excluir minha conta e dados da família.
- Revogar consentimento de cookies opcionais.
- Baixar política de privacidade.
- Canal de contato do encarregado/responsável por privacidade.

### 9.3 Retenção de dados

Sugestão inicial:

- Conta ativa: manter dados enquanto a família usar o serviço.
- Conta excluída: apagar dados pessoais e financeiros em até 30 dias, salvo obrigação legal.
- Logs técnicos: manter por 90 a 180 dias, com minimização.
- Consentimentos: manter registro pelo prazo necessário para comprovação.
- Backups: expurgar dados excluídos conforme ciclo técnico documentado.

### 9.4 Exclusão de dados

Ao excluir a família:

- Apagar perfil da família.
- Apagar rendas.
- Apagar contas.
- Apagar preços.
- Apagar planos de compra.
- Apagar membros vinculados, quando aplicável.
- Manter apenas registros mínimos anonimizados/agregados, se necessário.

### 9.5 Privacidade por padrão

- Perfil privado por padrão.
- Nada público por padrão.
- Sem ranking público.
- Sem feed de famílias.
- Sem compartilhamento de lista de compras sem ação explícita do usuário.
- Sem anúncios personalizados antes de consentimento.
- Sem coleta de dados de crianças além das faixas quantitativas.

---

## 10. Monetização Ética

### 10.1 Fontes permitidas

- Google AdSense em áreas públicas e educativas.
- Banners próprios com parceiros locais, desde que identificados.
- Doações via Pix, gateway ou plataforma externa.
- Patrocínios institucionais transparentes.

### 10.2 Regras para Google AdSense

- Nunca pedir que o usuário clique em anúncios.
- Nunca usar frases como “clique para ajudar”.
- Nunca disfarçar anúncio como botão do sistema.
- Rotular corretamente como “Anúncio” ou “Publicidade”.
- Não colocar anúncios em locais que confundem navegação.
- Evitar anúncios dentro de telas privadas com dados financeiros da família.
- Preferir AdSense em páginas públicas: blog, guias, educação financeira, dicas de economia.
- Não exibir anúncios em pop-up ou elementos que atrapalhem a navegação.

### 10.3 Banners próprios

Banners próprios podem aparecer em:

- Página inicial.
- Página de dicas.
- Área de materiais educativos.
- Rodapé.

Evitar banners próprios em:

- Tela de renda.
- Tela de dívidas.
- Tela de plano alimentar.
- Tela de dados da família.

### 10.4 Doações

Regras:

- Página clara: “Ajude a manter este projeto gratuito”.
- Não condicionar funcionalidades básicas à doação.
- Não prometer benefício fiscal sem estrutura jurídica adequada.
- Informar quem recebe a doação.
- Informar como o dinheiro será usado.
- Usar gateway confiável.
- Coletar o mínimo de dados possível.

---

## 11. Funcionalidades Detalhadas

### 11.1 Landing page pública

Objetivo: explicar o projeto e levar para cadastro.

Seções:

- Hero: proposta principal.
- Como funciona em 3 passos.
- Benefícios.
- Privacidade.
- Gratuito.
- Chamada para cadastro.
- Link para termos e privacidade.

### 11.2 Cadastro e login

Campos:

- Nome ou apelido do responsável.
- E-mail.
- Senha.
- Aceite dos termos.
- Aceite da política de privacidade.

Fluxo:

1. Usuário cria conta.
2. Sistema cria `family_id` automaticamente.
3. Usuário vira `family_owner`.
4. Redireciona para onboarding.

### 11.3 Onboarding familiar

Etapas:

1. Localização aproximada.
   - Estado.
   - Cidade.
   - CEP opcional.

2. Composição familiar.
   - Adultos.
   - Crianças 0-3.
   - Crianças 4-10.
   - Crianças 11-16.

3. Renda.
   - Renda semanal.
   - Renda mensal.
   - Renda variável, opcional.

4. Contas principais.
   - Aluguel.
   - Luz.
   - Água.
   - Gás.
   - Internet.
   - Celular.
   - Transporte.
   - Dívidas/parcelas.

5. Preferência de compra.
   - Compra semanal.
   - Compra quinzenal.
   - Compra mensal.

6. Revisão.
   - Mostrar resumo.
   - Explicar que a pessoa pode editar depois.

### 11.4 Dashboard

Cards principais:

- Dinheiro disponível na semana.
- Contas a reservar.
- Valor sugerido para mercado.
- Itens essenciais faltando preço.
- Próxima compra sugerida.
- Alertas.

Exemplo:

```txt
Entrou esta semana: R$ 520,00
Reserve para contas: R$ 180,00
Sugestão para mercado: até R$ 300,00
Margem de segurança: R$ 40,00
```

### 11.5 Cadastro de renda

Campos:

- Descrição.
- Valor.
- Frequência: semanal, quinzenal, mensal, única.
- Data de recebimento.
- Observação opcional.

### 11.6 Cadastro de contas e gastos fixos

Campos:

- Nome da conta.
- Categoria.
- Valor médio.
- Vencimento.
- Frequência.
- Essencial: sim/não.
- Pode pausar/cortar: sim/não.

Categorias iniciais:

- Moradia.
- Luz.
- Água.
- Gás.
- Internet.
- Celular.
- Transporte.
- Escola/creche.
- Saúde.
- Dívida/parcela.
- Assinatura.
- Outros.

### 11.7 Lista base de itens

O sistema deve vir com uma lista global de itens sugeridos, mas cada família pode ativar, desativar, editar preço e criar novos itens.

Categorias iniciais:

- Base alimentar.
- Proteínas.
- Hortifruti.
- Café da manhã.
- Infantil.
- Higiene.
- Limpeza.
- Gás/cozinha.
- Outros.

Itens iniciais sugeridos:

Base alimentar:

- Arroz 5kg.
- Feijão 1kg.
- Macarrão 500g.
- Óleo 900ml.
- Farinha de trigo 1kg.
- Farinha de mandioca 1kg.
- Fubá 1kg.
- Açúcar 1kg.
- Sal 1kg.
- Café 500g.
- Molho de tomate.

Proteínas:

- Ovos 12 unidades.
- Ovos 30 unidades.
- Frango kg.
- Carne moída kg.
- Sardinha lata.
- Atum lata.
- Leite 1L.

Hortifruti:

- Banana kg.
- Maçã kg.
- Laranja kg.
- Batata kg.
- Mandioca kg.
- Cenoura kg.
- Tomate kg.
- Cebola kg.
- Alho kg.
- Alface unidade.
- Repolho unidade.

Café da manhã:

- Pão francês kg.
- Pão de forma.
- Margarina.
- Aveia.
- Achocolatado.

Infantil:

- Fralda pacote.
- Lenço umedecido.
- Fórmula/leite infantil, opcional e sem recomendação médica.

Higiene:

- Sabonete.
- Creme dental.
- Papel higiênico.
- Absorvente.
- Shampoo.
- Desodorante.

Limpeza:

- Sabão em pó.
- Detergente.
- Água sanitária.
- Desinfetante.
- Esponja.
- Saco de lixo.

### 11.8 Cadastro de preços pela família

Campos:

- Item.
- Preço.
- Unidade.
- Quantidade da embalagem.
- Mercado/local de compra, opcional.
- Data da última atualização.
- Observação opcional.

Exemplo:

```txt
Item: Arroz
Embalagem: 5kg
Preço: R$ 24,90
Mercado: Atacadão
Atualizado em: 24/06/2026
```

### 11.9 Planejador de compra

Entradas:

- Orçamento disponível.
- Quantidade de adultos/crianças.
- Itens ativos da família.
- Preços cadastrados.
- Prioridade dos itens.
- Estoque em casa, opcional.

Saídas:

- Lista sugerida de compra.
- Total estimado.
- Itens que ficaram de fora por falta de orçamento.
- Sugestões de substituição.
- Alertas de itens sem preço cadastrado.

### 11.10 Prioridade de itens

Cada item pode ter prioridade:

- Essencial.
- Importante.
- Opcional.

Regra:

1. Montar lista essencial primeiro.
2. Adicionar importantes se couber.
3. Adicionar opcionais apenas se houver sobra.

### 11.11 Sugestão de quantidade por peso familiar

Usar um fator simples para estimar necessidade relativa:

```txt
Adulto = 1.00
Criança 0-3 = 0.35
Criança 4-10 = 0.55
Criança 11-16 = 0.80
```

Exemplo:

```txt
2 adultos + 1 criança de 4-10 = 2.55 pessoas-equivalentes
```

Esse fator não é diagnóstico nutricional. Serve apenas para estimar compra doméstica simples.

### 11.12 Motor de sugestão financeira

Cálculo base:

```txt
renda_semanal_total = renda semanal + equivalentes semanais de rendas mensais
contas_semanais = soma das contas mensais / 4.33 + contas semanais
valor_disponivel = renda_semanal_total - contas_semanais
reserva_sugerida = max(0, valor_disponivel * 0.05)
orçamento_mercado = valor_disponivel - reserva_sugerida
```

Regras:

- Se `valor_disponivel <= 0`, mostrar alerta acolhedor.
- Se contas fixas forem maiores que 60% da renda, mostrar alerta.
- Se assinaturas não essenciais forem maiores que 5% da renda, sugerir revisão.
- Se não houver preço suficiente para montar compra, guiar a família a preencher os preços primeiro.

Exemplo de alerta:

```txt
Suas contas fixas estão ocupando uma parte muito grande da renda. Talvez seja necessário revisar assinaturas, negociar dívidas ou buscar apoio local. Vamos começar separando o essencial da semana.
```

---

## 12. Modelo de Dados Sugerido

### 12.1 families

```sql
families (
  id uuid primary key,
  name text,
  city text,
  state text,
  approximate_zipcode text,
  created_at timestamptz,
  updated_at timestamptz,
  deleted_at timestamptz
)
```

### 12.2 users

```sql
users (
  id uuid primary key,
  family_id uuid references families(id),
  name text,
  email text unique,
  role text check (role in ('family_owner', 'family_member', 'system_admin')),
  created_at timestamptz,
  updated_at timestamptz
)
```

### 12.3 family_profiles

```sql
family_profiles (
  id uuid primary key,
  family_id uuid references families(id),
  adults_count int default 1,
  children_0_3_count int default 0,
  children_4_10_count int default 0,
  children_11_16_count int default 0,
  shopping_frequency text,
  created_at timestamptz,
  updated_at timestamptz
)
```

### 12.4 incomes

```sql
incomes (
  id uuid primary key,
  family_id uuid references families(id),
  description text not null,
  amount numeric(12,2) not null,
  frequency text check (frequency in ('weekly', 'biweekly', 'monthly', 'one_time')),
  received_at date,
  created_at timestamptz,
  updated_at timestamptz
)
```

### 12.5 expenses

```sql
expenses (
  id uuid primary key,
  family_id uuid references families(id),
  name text not null,
  category text not null,
  amount numeric(12,2) not null,
  frequency text check (frequency in ('weekly', 'biweekly', 'monthly', 'one_time')),
  due_day int,
  is_essential boolean default true,
  can_be_paused boolean default false,
  created_at timestamptz,
  updated_at timestamptz
)
```

### 12.6 global_items

Lista base mantida pelo sistema. Não contém dados pessoais.

```sql
global_items (
  id uuid primary key,
  name text not null,
  category text not null,
  default_unit text,
  default_package_quantity numeric(10,2),
  default_priority text check (default_priority in ('essential', 'important', 'optional')),
  is_active boolean default true,
  created_at timestamptz,
  updated_at timestamptz
)
```

### 12.7 family_items

Itens personalizados ou copiados da lista global para a família.

```sql
family_items (
  id uuid primary key,
  family_id uuid references families(id),
  global_item_id uuid references global_items(id),
  name text not null,
  category text not null,
  unit text,
  package_quantity numeric(10,2),
  price numeric(12,2),
  priority text check (priority in ('essential', 'important', 'optional')),
  preferred_store text,
  last_price_update date,
  is_active boolean default true,
  created_at timestamptz,
  updated_at timestamptz
)
```

### 12.8 shopping_plans

```sql
shopping_plans (
  id uuid primary key,
  family_id uuid references families(id),
  title text,
  budget numeric(12,2),
  estimated_total numeric(12,2),
  period_start date,
  period_end date,
  status text check (status in ('draft', 'active', 'completed', 'archived')),
  created_at timestamptz,
  updated_at timestamptz
)
```

### 12.9 shopping_plan_items

```sql
shopping_plan_items (
  id uuid primary key,
  family_id uuid references families(id),
  shopping_plan_id uuid references shopping_plans(id),
  family_item_id uuid references family_items(id),
  quantity numeric(10,2),
  estimated_price numeric(12,2),
  estimated_total numeric(12,2),
  is_checked boolean default false,
  created_at timestamptz,
  updated_at timestamptz
)
```

### 12.10 cookie_consents

```sql
cookie_consents (
  id uuid primary key,
  user_id uuid,
  family_id uuid,
  necessary boolean default true,
  analytics boolean default false,
  ads_personalized boolean default false,
  ads_non_personalized boolean default false,
  consent_version text,
  created_at timestamptz
)
```

### 12.11 audit_logs

```sql
audit_logs (
  id uuid primary key,
  actor_user_id uuid,
  family_id uuid,
  action text,
  entity_type text,
  entity_id uuid,
  metadata jsonb,
  created_at timestamptz
)
```

Não salvar dados sensíveis no `metadata`.

---

## 13. APIs Sugeridas

### 13.1 Autenticação

```txt
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/forgot-password
POST /api/auth/reset-password
```

### 13.2 Família

```txt
GET /api/family/me
PATCH /api/family/me
DELETE /api/family/me
GET /api/family/export
```

### 13.3 Perfil familiar

```txt
GET /api/family/profile
PUT /api/family/profile
```

### 13.4 Rendas

```txt
GET /api/incomes
POST /api/incomes
PATCH /api/incomes/:id
DELETE /api/incomes/:id
```

### 13.5 Contas/gastos

```txt
GET /api/expenses
POST /api/expenses
PATCH /api/expenses/:id
DELETE /api/expenses/:id
```

### 13.6 Itens e preços

```txt
GET /api/items/global
GET /api/items/family
POST /api/items/family
PATCH /api/items/family/:id
DELETE /api/items/family/:id
POST /api/items/import-defaults
```

### 13.7 Planejamento

```txt
POST /api/plans/generate
GET /api/plans
GET /api/plans/:id
PATCH /api/plans/:id
DELETE /api/plans/:id
POST /api/plans/:id/complete
```

### 13.8 Privacidade

```txt
GET /api/privacy/export
POST /api/privacy/delete-request
POST /api/privacy/cookie-consent
GET /api/privacy/cookie-consent
```

---

## 14. Regras de Negócio

### 14.1 Conversão de frequência

```txt
weekly = valor
biweekly = valor / 2
monthly = valor / 4.33
one_time = considerar apenas na semana/data definida
```

### 14.2 Status financeiro da semana

```txt
se renda semanal <= 0:
  status = sem_renda_cadastrada

se contas semanais >= renda semanal:
  status = crítico

se contas semanais >= 0.7 * renda semanal:
  status = apertado

se orçamento mercado > 0:
  status = planejável
```

### 14.3 Compra sugerida

1. Carregar itens ativos da família.
2. Separar por prioridade.
3. Ignorar itens sem preço e listar em “faltando preço”.
4. Adicionar itens essenciais até caber no orçamento.
5. Se sobrar orçamento, adicionar itens importantes.
6. Se ainda sobrar, adicionar opcionais.
7. Exibir total estimado.
8. Exibir saldo restante.

### 14.4 Itens sem preço

Se muitos itens estiverem sem preço, mostrar:

```txt
Para montar uma sugestão melhor, cadastre o preço dos itens que sua família mais compra.
Comece pelos 10 principais: arroz, feijão, óleo, ovos, frango, leite, pão, banana, batata e papel higiênico.
```

---

## 15. UX e Telas

### 15.1 Rotas públicas

```txt
/
/sobre
/como-funciona
/dicas
/privacidade
/termos
/cookies
/doar
/login
/cadastro
```

### 15.2 Rotas privadas

```txt
/app
/app/onboarding
/app/familia
/app/renda
/app/contas
/app/itens
/app/precos
/app/planejar-compra
/app/planos
/app/privacidade
/app/configuracoes
```

### 15.3 Estrutura visual do dashboard

Prioridade mobile-first.

Componentes:

- Cabeçalho simples.
- Card de resumo semanal.
- Botão grande: “Planejar compra da semana”.
- Card “Contas para reservar”.
- Card “Preços faltando”.
- Card “Dicas para economizar”.
- Rodapé com privacidade e doação.

---

## 16. Stack Recomendada

### 16.1 Opção rápida e moderna

- Next.js.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Supabase Auth.
- Supabase Postgres.
- Row Level Security.
- Zod.
- React Hook Form.
- TanStack Query ou Server Actions.
- Vercel ou Cloudflare Pages.

### 16.2 Alternativa full custom

- React/Vite.
- Node.js/Express ou NestJS.
- PostgreSQL.
- Prisma.
- Auth própria ou Auth.js.
- Redis para rate limit.
- Docker.

### 16.3 Recomendação para este projeto

Usar **Next.js + Supabase** para acelerar o MVP, com RLS bem configurado desde o começo.

Motivo:

- Autenticação pronta.
- Banco PostgreSQL.
- RLS facilita isolamento por família.
- Menos tempo criando infraestrutura.
- Bom para agente de IA implementar em etapas.

---

## 17. Estrutura de Pastas Sugerida

```txt
/src
  /app
    /(public)
      /page.tsx
      /sobre/page.tsx
      /como-funciona/page.tsx
      /dicas/page.tsx
      /privacidade/page.tsx
      /termos/page.tsx
      /cookies/page.tsx
      /doar/page.tsx
    /(auth)
      /login/page.tsx
      /cadastro/page.tsx
    /(app)
      /app/page.tsx
      /app/onboarding/page.tsx
      /app/familia/page.tsx
      /app/renda/page.tsx
      /app/contas/page.tsx
      /app/itens/page.tsx
      /app/precos/page.tsx
      /app/planejar-compra/page.tsx
      /app/privacidade/page.tsx
  /components
    /ui
    /layout
    /forms
    /dashboard
    /privacy
    /ads
  /lib
    /auth
    /db
    /tenant
    /privacy
    /calculations
    /security
  /server
    /actions
    /queries
    /mutations
  /types
  /schemas
  /data
    default-items.ts
/docs
  PRODUCT_SPEC.md
  PRIVACY_MODEL.md
  SECURITY_CHECKLIST.md
  TERMS_DRAFT.md
  COOKIE_POLICY_DRAFT.md
/supabase
  /migrations
  /policies
```

---

## 18. Instruções Obrigatórias para Agentes de IA

### 18.1 Regra principal

Antes de criar qualquer tela bonita, implementar:

1. Autenticação.
2. Criação automática de família.
3. `family_id` na sessão.
4. Row Level Security ou filtro server-side obrigatório.
5. Teste de isolamento entre famílias.

### 18.2 O agente não pode

- Criar dados mockados em produção.
- Criar endpoint sem autenticação para dados privados.
- Expor `family_id` de outra família.
- Usar `localStorage` para dados financeiros.
- Criar tela admin que lista famílias com dados financeiros.
- Carregar AdSense dentro do dashboard privado sem análise de privacidade.
- Coletar CPF ou nome de crianças.
- Criar “compartilhar minha situação financeira” como recurso padrão.

### 18.3 O agente deve sempre

- Criar validações com Zod.
- Criar types TypeScript.
- Criar migrations versionadas.
- Criar testes mínimos para regras financeiras.
- Criar componentes mobile-first.
- Criar textos simples em português brasileiro.
- Criar telas de erro acolhedoras.
- Atualizar este documento se mudar decisões de arquitetura.

---

## 19. Roadmap Técnico por Fases

### Fase 0 — Fundação

- Criar projeto.
- Configurar lint, prettier e TypeScript strict.
- Configurar Supabase.
- Criar migrations iniciais.
- Criar auth.
- Criar layout público e privado.
- Criar middleware de autenticação.
- Criar helper `getCurrentFamilyId()`.

Critério de aceite:

- Usuário cria conta.
- Família é criada automaticamente.
- Usuário acessa dashboard vazio.
- Usuário sem login não acessa `/app`.

### Fase 1 — Perfil da família

- Onboarding.
- Cadastro de composição familiar.
- Localização aproximada.
- Preferência de compra.

Critério de aceite:

- Família preenche dados básicos.
- Dashboard mostra resumo da composição.
- Nenhum dado aparece para outro usuário.

### Fase 2 — Renda e contas

- CRUD de rendas.
- CRUD de contas.
- Conversão semanal.
- Resumo financeiro.

Critério de aceite:

- Sistema calcula renda semanal equivalente.
- Sistema calcula contas semanais equivalentes.
- Sistema mostra valor disponível.

### Fase 3 — Itens e preços

- Seed de `global_items`.
- Importar itens padrão para família.
- CRUD de itens da família.
- Cadastro de preço.
- Indicação de itens sem preço.

Critério de aceite:

- Família consegue editar preços.
- Família consegue adicionar item próprio.
- Preços não são compartilhados entre famílias.

### Fase 4 — Planejamento de compra

- Motor de sugestão.
- Geração de lista por orçamento.
- Priorização essencial/importante/opcional.
- Tela de lista de compra.
- Marcar item como comprado.

Critério de aceite:

- Sistema gera lista que não ultrapassa orçamento definido.
- Mostra itens que não couberam.
- Mostra itens sem preço.

### Fase 5 — Privacidade, termos e cookies

- Política de privacidade pública.
- Termos de uso públicos.
- Política de cookies pública.
- Banner de cookies.
- Tela de exportação/exclusão de dados.
- Registro de consentimento.

Critério de aceite:

- Usuário pode ver/exportar/excluir dados.
- Cookies opcionais não carregam antes do consentimento.
- Termos são aceitos no cadastro.

### Fase 6 — Monetização

- Página de doação.
- Componente de banner próprio.
- Estrutura para AdSense apenas em páginas públicas.
- Configuração de consentimento para anúncios.

Critério de aceite:

- Doação não bloqueia recurso gratuito.
- Anúncios são identificados.
- Não há incentivo a clique.

### Fase 7 — Conteúdo educativo

- Página de dicas.
- Guias simples.
- Materiais sobre economia doméstica.
- Conteúdo público monetizável.

Critério de aceite:

- Conteúdo público ajuda SEO.
- Conteúdo não expõe dados de usuários.

---

## 20. Testes Obrigatórios

### 20.1 Testes de cálculo

- Converter renda mensal em semanal.
- Converter conta mensal em semanal.
- Calcular orçamento disponível.
- Calcular reserva sugerida.
- Gerar lista que respeita orçamento.
- Não incluir item sem preço no total.

### 20.2 Testes de tenant

Cenário:

1. Criar Família A.
2. Criar Família B.
3. Família A cadastra renda.
4. Família B tenta acessar renda da Família A por ID.
5. API deve retornar 403 ou 404.

### 20.3 Testes de privacidade

- Excluir conta remove dados privados.
- Exportar dados só retorna dados da própria família.
- Cookie consent salva preferências.
- Scripts opcionais não carregam antes do consentimento.

---

## 21. Política de Privacidade — Rascunho de Conteúdo

> Este texto é rascunho para orientar implementação. Revisar juridicamente antes de publicar.

A política deve explicar:

- Quem é responsável pelo site.
- Quais dados são coletados.
- Para que os dados são usados.
- Que os preços são cadastrados pela própria família.
- Que os dados financeiros não são vendidos.
- Que dados de uma família não são compartilhados com outra.
- Que anúncios podem usar cookies, conforme consentimento.
- Que doações podem ser processadas por terceiros.
- Como pedir acesso, correção e exclusão dos dados.
- Como revogar consentimentos.
- Como entrar em contato.

Texto base curto:

```txt
Nós coletamos apenas os dados necessários para ajudar sua família a organizar renda, contas e compras. Os dados financeiros cadastrados por você são privados e não são compartilhados com outras famílias. Não coletamos CPF, documentos, dados bancários ou nome de crianças no funcionamento básico do serviço.
```

---

## 22. Termos de Uso — Rascunho de Conteúdo

> Este texto é rascunho para orientar implementação. Revisar juridicamente antes de publicar.

Os termos devem explicar:

- O serviço é gratuito.
- As sugestões são estimativas.
- O usuário é responsável pelos dados que cadastra.
- O sistema não substitui orientação financeira, nutricional, jurídica ou social profissional.
- O sistema não garante preço de mercado.
- O sistema não vende alimentos.
- O sistema não realiza pagamento de contas.
- O sistema pode exibir anúncios e receber doações.
- Uso indevido pode gerar bloqueio.
- O usuário pode pedir exclusão da conta.

Texto base curto:

```txt
O Mesa da Semana oferece sugestões de organização com base nas informações e preços cadastrados pelo próprio usuário. As sugestões são estimativas e podem não refletir todos os custos reais da família. O serviço não vende produtos, não realiza pagamentos e não garante economia financeira.
```

---

## 23. Política de Cookies — Rascunho de Conteúdo

Tipos:

1. Cookies necessários.
   - Login.
   - Segurança.
   - Preferências essenciais.

2. Cookies de analytics.
   - Medir uso de forma agregada.
   - Devem ser opcionais.

3. Cookies de publicidade.
   - Usados para anúncios.
   - Devem ser opcionais quando aplicável.
   - Devem respeitar consentimento.

Texto base curto:

```txt
Usamos cookies necessários para manter sua sessão segura e o funcionamento do site. Cookies de análise e publicidade só devem ser usados conforme suas escolhas no banner de consentimento.
```

---

## 24. Conteúdo Educativo Inicial

Criar páginas públicas simples:

- Como organizar o dinheiro da semana.
- Como separar contas antes de ir ao mercado.
- Como montar uma compra básica.
- Como identificar assinaturas que pesam no orçamento.
- Como atualizar preços no sistema.
- Como conversar em família sobre prioridades.
- Como fazer lista antes de ir ao mercado.

Essas páginas são boas para SEO, anúncios e utilidade pública.

---

## 25. Métricas

### 25.1 Métricas permitidas

Preferir métricas agregadas e anônimas:

- Total de usuários ativos.
- Total de famílias cadastradas.
- Quantidade de planos gerados.
- Itens mais usados da lista global, de forma agregada.
- Páginas públicas mais acessadas.
- Taxa de conclusão do onboarding.

### 25.2 Métricas proibidas ou de alto risco

Evitar:

- Ranking de renda.
- Média pública de renda por cidade com poucos usuários.
- Exposição de famílias vulneráveis por região.
- Segmentação de anúncio usando renda cadastrada.
- Venda de base de dados.
- Compartilhamento com parceiros comerciais.

---

## 26. Design Mobile-First

A maioria dos usuários deve acessar por celular.

Regras:

- Botões grandes.
- Fontes legíveis.
- Contraste alto.
- Fluxos curtos.
- Não exigir planilha mental.
- Não sobrecarregar a tela com gráficos.
- Sempre mostrar o próximo passo.

Componentes importantes:

- Card de dinheiro da semana.
- Barra de progresso do orçamento.
- Lista de compra com checkboxes.
- Botão fixo “Adicionar preço”.
- Botão fixo “Planejar compra”.

---

## 27. Acessibilidade

- Labels em todos os inputs.
- Navegação por teclado.
- Contraste adequado.
- Não depender apenas de cor para alertas.
- Mensagens claras de erro.
- Máscara de dinheiro sem impedir digitação simples.
- Textos em português direto.

---

## 28. Administração do Sistema

### 28.1 Admin pode

- Criar/editar itens globais.
- Gerenciar conteúdo público.
- Gerenciar banners próprios.
- Ver métricas agregadas.
- Ver logs técnicos sanitizados.

### 28.2 Admin não pode por padrão

- Ver renda de uma família.
- Ver lista de compras de uma família.
- Ver dívidas de uma família.
- Ver preços cadastrados por uma família específica.
- Exportar dados individuais sem base legítima.

### 28.3 Acesso excepcional

Se um dia houver suporte com acesso a dados:

- Exigir autorização explícita do usuário.
- Registrar auditoria.
- Limitar tempo.
- Mostrar ao usuário que o acesso ocorreu.
- Preferir suporte sem acesso a dados privados.

---

## 29. Prompt Base para Claude/Agente

Use este prompt ao iniciar uma sessão de desenvolvimento:

```txt
Você é um agente de engenharia responsável por construir o app Mesa da Semana conforme o arquivo PRODUCT_SPEC.md.

Prioridades absolutas:
1. Privacidade e isolamento por família antes de qualquer feature visual.
2. Nunca expor dados de uma família para outra.
3. Não coletar CPF, documentos, dados bancários ou nomes de crianças.
4. Não salvar dados financeiros em localStorage ou cookies legíveis por JavaScript.
5. Usar português brasileiro simples e acolhedor.
6. Implementar mobile-first.
7. Criar validações, migrations e testes mínimos para cada módulo.
8. Atualizar a documentação quando tomar decisão técnica relevante.

Comece pela Fase 0 do roadmap. Ao concluir cada fase, gere um resumo do que foi feito, arquivos alterados, riscos encontrados e próximos passos.
```

---

## 30. Checklist de Pronto para Produção

Antes de publicar:

- [ ] HTTPS ativo.
- [ ] Auth funcionando.
- [ ] RLS/filtro por família testado.
- [ ] Teste de acesso cruzado entre famílias.
- [ ] Política de privacidade publicada.
- [ ] Termos de uso publicados.
- [ ] Política de cookies publicada.
- [ ] Banner de cookies funcionando.
- [ ] Scripts opcionais bloqueados antes do consentimento.
- [ ] Dados de crianças limitados a quantidade/faixa etária.
- [ ] Exportação de dados funcionando.
- [ ] Exclusão de dados funcionando.
- [ ] Logs sem dados financeiros.
- [ ] Backups configurados.
- [ ] Rate limit em login.
- [ ] CSP configurada.
- [ ] Nenhuma chave secreta no repositório.
- [ ] AdSense apenas em áreas adequadas.
- [ ] Nenhum pedido de clique em anúncio.
- [ ] Página de doação transparente.
- [ ] Revisão jurídica mínima feita.

---

## 31. Decisões de Produto Já Tomadas

- O sistema não buscará preços automaticamente no MVP.
- A própria família cadastrará seus preços.
- O sistema trará uma lista inicial de alimentos e mantimentos.
- Cada família poderá adicionar itens próprios.
- O app será gratuito.
- Monetização será por anúncios, banners próprios e doações.
- Dados familiares e financeiros serão isolados por tenant.
- Crianças serão tratadas apenas por quantidade/faixa etária.
- Não haverá marketplace nem pagamento de contas.
- Não haverá venda de dados.

---

## 32. Decisões Pendentes

- Nome final do produto.
- Identidade visual.
- Stack final.
- Gateway/plataforma de doações.
- Uso ou não de Google Analytics.
- Uso inicial ou posterior de AdSense.
- Se haverá modo convidado sem login.
- Se haverá compartilhamento manual de lista de compra por WhatsApp.
- Quem será o controlador formal dos dados.
- E-mail de contato para privacidade.

---

## 33. Observações Finais

Este projeto deve ser tratado como uma ferramenta social de apoio, não como produto financeiro tradicional.

O sucesso do app não está em ter muitos gráficos. Está em fazer uma família entender, em poucos minutos, como organizar o dinheiro da semana e comprar o essencial com mais clareza.

A regra de ouro é:

> “Ajudar sem explorar, orientar sem julgar, monetizar sem invadir.”
