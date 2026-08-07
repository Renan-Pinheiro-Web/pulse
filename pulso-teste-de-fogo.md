# Teste de Fogo — Pulso

Roteiro para validar o dashboard de monitoramento de ponta a ponta: autenticação, painel, monitores, incidentes, configurações e página pública. Os números foram conferidos direto nos dados do projeto — se algo não bater, é bug real.

## Como preparar o ambiente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

**Credenciais de demonstração:**
- E-mail: `ops@pulso.app`
- Senha: `pulso2026`

---

## Antes de começar: comportamento esperado (não é bug)

Como o projeto usa dados fictícios em memória, sem backend:

1. **Convidar alguém na tela de Equipe não adiciona a pessoa na lista.** O formulário valida e mostra a confirmação, mas não persiste — é demonstração do fluxo.
2. **Ativar/desativar um canal de notificação ou trocar de plano não salva nada.** Ao recarregar, tudo volta ao estado inicial.
3. **O sistema aparece com status "Interrupção em andamento" (vermelho) de propósito.** Há dois incidentes deixados em aberto (gateway de pagamento e serviço de busca) para o painel demonstrar os estados de falha e degradação, em vez de aparecer sempre "tudo verde".

Qualquer coisa além dessas é problema de verdade — anote na tabela no final.

---

## Bloco 0 — Ambiente

- [ ] `npm install` roda sem erro
- [ ] `npm run dev` sobe o servidor sem erro
- [ ] Nenhum erro no console do navegador (F12 → Console)

## Bloco 1 — Autenticação e proteção de rotas

- [ ] Acessar `/` sem estar logado redireciona para `/login`
- [ ] Acessar `/monitores` ou `/incidentes` direto também redireciona para o login
- [ ] Logar com senha errada mostra "E-mail ou senha incorretos"
- [ ] Logar com `ops@pulso.app` / `pulso2026` entra no painel
- [ ] Estando logado, acessar `/login` redireciona automaticamente para o painel
- [ ] O botão "Sair" (rodapé da barra lateral) desloga e volta ao login
- [ ] Depois de deslogar, tentar acessar `/configuracoes/plano` redireciona ao login

## Bloco 2 — Painel (`/`)

- [ ] A faixa de status no topo mostra "Interrupção em andamento" (esperado, ver aviso)
- [ ] Os 4 cartões de métrica aparecem preenchidos
- [ ] "Monitores operacionais" mostra **10/12**
- [ ] "Incidentes ativos" mostra **2**
- [ ] "Degradados" mostra **1**
- [ ] O gráfico "Disponibilidade geral · últimos 30 dias" renderiza barras
- [ ] A lista de monitores mostra os serviços com status, os não-operacionais aparecem no topo
- [ ] A lista de incidentes recentes mostra os mais novos primeiro
- [ ] Clicar em um monitor abre o detalhe dele; clicar em um incidente abre o incidente

## Bloco 3 — Monitores (`/monitores`)

- [ ] O contador mostra **12 monitores**
- [ ] Buscar **"api"** filtra para os monitores de API
- [ ] Buscar por parte de uma URL (ex: **"internal"**) também filtra
- [ ] Filtrar categoria **Infraestrutura** reduz a lista corretamente
- [ ] Filtrar status **Fora do ar** mostra apenas o "Gateway de pagamento"
- [ ] Filtrar status **Degradado** mostra apenas o "Serviço de busca"
- [ ] "Limpar filtros" volta ao estado inicial
- [ ] Cada linha mostra tempo de resposta e uptime 30d em fonte monoespaçada
- [ ] Recarregar com filtros na URL mantém os filtros

## Bloco 4 — Detalhe do monitor

Abra o **"Gateway de pagamento"** (que está fora do ar).

- [ ] Mostra o status "Fora do ar" com o ponto pulsante
- [ ] Os 4 cartões de métrica aparecem (disponibilidade, resposta, dias sem incidente, indisponibilidade)
- [ ] O gráfico de disponibilidade de 30 dias renderiza, com barras de dias ruins em cor diferente
- [ ] O gráfico de tempo de resposta de 24h renderiza como área
- [ ] O histórico de incidentes lista os incidentes daquele monitor
- [ ] A trilha (breadcrumb) volta para a lista de monitores
- [ ] Abrir um monitor saudável (ex: "Site institucional") mostra disponibilidade alta e poucos ou nenhum incidente
- [ ] Acessar um monitor inexistente (ex `/monitores/nao-existe`) mostra a página 404

## Bloco 5 — Incidentes (`/incidentes`)

- [ ] O contador mostra **16 incidentes**
- [ ] A coluna "Situação" mostra "Em aberto" (coral) para 2 deles e "Resolvido" para o resto
- [ ] A coluna "Duração" mostra tempos plausíveis (minutos/horas)
- [ ] Buscar por um código (ex: **"INC-006"**) encontra o incidente
- [ ] Filtrar severidade **Crítico** mostra apenas o incidente de login social
- [ ] Filtrar severidade **Maior** mostra os incidentes major
- [ ] "Limpar filtros" volta ao estado inicial

## Bloco 6 — Detalhe do incidente e linha do tempo

Abra um incidente resolvido (ex: o de "Indisponibilidade total no login social").

- [ ] Mostra severidade, situação e o monitor afetado (com link para ele)
- [ ] A grade de fatos mostra código, severidade, início e "resolvido em"
- [ ] A **linha do tempo** mostra as atualizações em ordem, da mais recente para a mais antiga
- [ ] A atualização mais recente aparece marcada como tal
- [ ] Cada etapa (investigando, identificado, monitorando, resolvido) tem uma cor de marcador
- [ ] Abrir um incidente em aberto mostra a situação atual (não "resolvido")
- [ ] Acessar um incidente inexistente (ex `/incidentes/nao-existe`) mostra a página 404

## Bloco 7 — Configurações · Equipe

- [ ] As abas (Equipe, Notificações, Plano) aparecem e navegam entre si
- [ ] A lista mostra **5 membros**, com papel (Administrador/Membro) e data de entrada
- [ ] Enviar um convite com e-mail vazio mostra erro de validação
- [ ] E-mail inválido (ex `"abc"`) mostra erro específico
- [ ] Enviar um convite válido mostra a confirmação "Convite enviado para..."
- [ ] O convite não adiciona ninguém à lista — **esperado**, ver aviso no início

## Bloco 8 — Configurações · Notificações

- [ ] A lista mostra 4 canais (e-mail, Slack, webhook)
- [ ] Cada canal tem um interruptor (toggle) que liga/desliga ao clicar
- [ ] O interruptor muda de cor conforme o estado
- [ ] Recarregar a página reverte os toggles ao estado inicial — **esperado**

## Bloco 9 — Configurações · Plano

- [ ] O cartão do plano atual mostra "Crescimento", "Ativo" e a data de renovação
- [ ] As duas barras de uso (monitores e verificações) aparecem preenchidas
- [ ] A barra de verificações (84.200 / 150.000) fica em cor de atenção se passar de 75% — confira a cor
- [ ] A comparação de planos mostra os 3 tiers (Inicial, Crescimento, Escala)
- [ ] O plano atual (Crescimento) aparece destacado e com o botão desabilitado

## Bloco 10 — Página pública de status (`/status`)

- [ ] Acessar `/status` funciona **sem estar logado** (abra numa aba anônima para confirmar)
- [ ] A faixa de status geral aparece no topo
- [ ] A seção "Incidentes em andamento" mostra os 2 incidentes abertos
- [ ] Os serviços aparecem agrupados por categoria (Core, Infraestrutura, Terceiros)
- [ ] Cada serviço mostra o ponto de status e o rótulo (Operacional/Degradado/Fora do ar)
- [ ] O layout é diferente do painel (não tem a barra lateral de navegação)

## Bloco 11 — Responsividade

Teste em celular (~375px), tablet (~768px) e desktop (~1280px) via DevTools.

- [ ] A barra lateral do painel vira uma barra horizontal rolável no mobile
- [ ] Os cartões de métrica empilham no mobile
- [ ] As tabelas de monitores e incidentes rolam na horizontal sem quebrar a página
- [ ] Os gráficos se ajustam à largura da tela
- [ ] A linha do tempo do incidente continua legível no mobile
- [ ] A página pública de status é utilizável no mobile

## Bloco 12 — Acessibilidade

- [ ] O primeiro **Tab** na página revela "Pular para o conteúdo"
- [ ] Dá para navegar pela barra lateral e pelas tabelas só com teclado
- [ ] Todo elemento interativo mostra contorno de foco visível
- [ ] Os interruptores de notificação respondem ao teclado (Enter/Espaço)
- [ ] Com "reduzir movimento" ativo no sistema, o ponto de status para de pulsar
- [ ] Zoom a 200% não quebra o layout

## Bloco 13 — Build e qualidade (linha de comando)

```bash
npm run lint       # sem erro
npm run typecheck  # sem erro
npm test           # 30 testes devem passar
npm run build      # deve concluir sem erro
```

- [ ] `npm run lint` sem erros
- [ ] `npm run typecheck` sem erros
- [ ] `npm test` — 30 testes passando
- [ ] `npm run build` conclui sem erros

---

## Registro de problemas encontrados

| Bloco | Onde (URL/tela) | O que aconteceu | O que era esperado |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
