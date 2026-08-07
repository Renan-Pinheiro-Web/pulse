# Pulso

Dashboard de monitoramento de disponibilidade (uptime monitoring) para serviços web. Projeto de portfólio construído para demonstrar padrões de interface de SaaS em React: dados derivados de uma fonte única, séries temporais, linha do tempo de incidentes, área autenticada com sessão e uma página de status pública separada.

**Demonstração:** _adicione aqui o link do deploy_

```bash
npm install
npm run dev
```

Acesso ao painel em `/`. A página de status pública fica em `/status` e não exige login. Credenciais de demonstração já vêm preenchidas no formulário.

---

## O problema

Um painel de monitoramento tem uma armadilha de arquitetura: o status de cada serviço, o status geral do sistema, a disponibilidade e o histórico são a mesma informação vista de ângulos diferentes. Se cada tela calcular seu próprio status, elas divergem — a lista mostra "operacional" enquanto o detalhe mostra "fora do ar".

A decisão central deste projeto é ter uma **fonte única da verdade**: o status é sempre derivado dos incidentes em aberto, nunca armazenado. Um serviço está fora do ar porque existe um incidente crítico ativo apontando para ele, não porque um campo `status` diz isso.

## Decisões de arquitetura

### Status derivado, não armazenado

`src/lib/status.ts` calcula o status de um monitor a partir dos incidentes em aberto que o referenciam: um incidente `minor` deixa o serviço degradado, um `major` ou `critical` o derruba, e o pior caso vence quando há vários. O status geral do sistema é derivado do conjunto de status dos monitores. Nenhum status é escrito à mão nos dados.

```ts
monitorStatus("m-06", incidents); // "down" — há um incidente major em aberto
overallSystemStatus(["operational", "degraded", "down"]); // "outage"
```

O mesmo vale para a disponibilidade: `src/lib/uptime.ts` parte de um histórico base e aplica a indisponibilidade de cada incidente ao dia correspondente, então o gráfico de uptime e os incidentes contam a mesma história. Essas duas bibliotecas são funções puras, cobertas por vinte testes.

### Dados que envelhecem bem

Os incidentes são declarados em dias relativos a hoje, não em datas fixas. O gráfico dos últimos 30 dias e a lista de "incidentes recentes" ficam sempre atuais, independentemente de quando o projeto for aberto. Dois incidentes ficam propositalmente em aberto, então o painel demonstra estados de degradação e falha em vez de aparecer sempre "tudo verde".

O histórico de disponibilidade e de tempo de resposta é gerado por um gerador pseudoaleatório com semente (`src/lib/random.ts`): os gráficos têm variação realista, mas são determinísticos — o mesmo monitor produz sempre a mesma curva, sem dados quebrados entre recarregamentos.

### Um motor de consulta para três listagens

`src/lib/query.ts` concentra busca (ignorando acentos), filtro, ordenação e paginação numa função tipada, reutilizada pela lista de monitores, pela lista de incidentes e pelas tabelas de configuração. O estado dessas listagens vive na URL, então qualquer combinação de filtros é um link compartilhável.

### Duas superfícies, os mesmos dados

O painel autenticado e a página de status pública consomem o mesmo repositório, mas apresentam recortes diferentes: o painel mostra latência, limites de plano e edição; a página pública mostra apenas o essencial que um cliente final precisa ver. É a prova de que a camada de dados está separada da apresentação.

### Proteção de rotas

Um proxy (`src/proxy.ts`, o antigo middleware do Next) protege todas as rotas do painel: sem sessão, o acesso é redirecionado para o login; com sessão, o login redireciona de volta para o painel. A página `/status` fica de fora do matcher, acessível a qualquer um.

## Direção visual

O tema é escuro, de console de operações, mas foge do clichê de fundo preto com verde neon. A base é um azul-carvão, com teal como cor de marca e âmbar e coral usados apenas como sinal semântico — âmbar para degradação, coral para falha. Nada é colorido por decoração; a cor sempre carrega significado de status.

Tipografia em Sora (títulos), IBM Plex Sans (texto) e JetBrains Mono para todo dado técnico — tempo de resposta, disponibilidade, timestamps, URLs. O elemento de assinatura é o traço de pulso (um sinal de ECG em SVG) que aparece no login e na página pública, e o ponto de status com anel pulsante que reforça a ideia de monitoramento ao vivo. Ambos respeitam `prefers-reduced-motion`.

## Acessibilidade e qualidade

- Navegação por teclado com foco visível e link para pular ao conteúdo
- `aria-current` na navegação, `role="switch"` nos toggles, `role="progressbar"` nas barras de uso
- Cor nunca é o único indicador de status — sempre acompanha texto
- `prefers-reduced-motion` desativa a animação de pulso
- Layout responsivo a partir de 360px
- Fontes auto-hospedadas via npm, sem chamadas a terceiros

## Stack

| Camada | Escolha |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Linguagem | TypeScript em modo estrito |
| Estilo | Tailwind CSS 4 com tokens em `@theme` |
| Gráficos | Recharts |
| Formulários | React Hook Form + Zod |
| Testes | Vitest |

Os dados são um conjunto fictício em memória, com status e disponibilidade derivados em tempo de execução. O foco do projeto é a camada de interface e a lógica de derivação de estado.

## Scripts

```bash
npm run dev        # ambiente de desenvolvimento
npm run build      # build de produção
npm run lint       # ESLint
npm run typecheck  # checagem de tipos
npm test           # testes
```

A integração contínua roda os quatro a cada push e pull request.

## Estrutura

```
src/
├── app/
│   ├── (dashboard)/      painel, monitores, incidentes, configurações
│   ├── login/            autenticação
│   ├── status/           página de status pública
│   └── api/sessao/       sessão
├── components/
│   ├── ui/               primitivas reutilizáveis
│   ├── dashboard/        gráficos, tabelas, formulários do painel
│   ├── status/           indicadores de status e traço de pulso
│   └── layout/           estrutura compartilhada
├── hooks/                estado derivado da URL
├── lib/                  status, uptime, consulta, plano, formatação
├── server/               dados e repositório
└── types/                modelo do domínio
```
