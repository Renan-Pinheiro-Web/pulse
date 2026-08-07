import type { Incident, IncidentSeverity, IncidentStage } from "@/types";
import { daysAgo, minutesAfter } from "@/lib/dates";

type UpdateSpec = { offsetMinutes: number; stage: IncidentStage; message: string };

type IncidentSpec = {
  id: string;
  monitorId: string;
  title: string;
  severity: IncidentSeverity;
  startDaysAgo: number;
  startHour?: number;
  updates: UpdateSpec[];
  resolved: boolean;
};

const buildIncident = (spec: IncidentSpec): Incident => {
  const startedAt = daysAgo(spec.startDaysAgo, spec.startHour ?? 10);

  const updates = spec.updates.map((update) => ({
    timestamp: minutesAfter(startedAt, update.offsetMinutes).toISOString(),
    stage: update.stage,
    message: update.message,
  }));

  const last = updates.at(-1);

  return {
    id: spec.id,
    code: `INC-${spec.id.replace("i-", "")}`,
    monitorId: spec.monitorId,
    title: spec.title,
    severity: spec.severity,
    startedAt: startedAt.toISOString(),
    resolvedAt: spec.resolved && last ? last.timestamp : null,
    updates,
  };
};

const specs: IncidentSpec[] = [
  {
    id: "i-001",
    monitorId: "m-06",
    title: "Parceiro de pagamento retornando erros 502",
    severity: "major",
    startDaysAgo: 0,
    startHour: 9,
    resolved: false,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Detectado aumento de erros 502 nas confirmações de pagamento." },
      { offsetMinutes: 18, stage: "identificado", message: "Confirmado com o parceiro: instabilidade na API deles, sem previsão." },
      { offsetMinutes: 55, stage: "monitorando", message: "Parceiro reporta mitigação parcial. Acompanhando taxa de erro." },
    ],
  },
  {
    id: "i-002",
    monitorId: "m-08",
    title: "Índice desatualizado retornando resultados incompletos",
    severity: "minor",
    startDaysAgo: 1,
    startHour: 14,
    resolved: false,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Resultados de busca não refletem itens criados nas últimas horas." },
      { offsetMinutes: 40, stage: "identificado", message: "Job de reindexação travado. Reiniciando processo manualmente." },
    ],
  },
  {
    id: "i-003",
    monitorId: "m-01",
    title: "Aumento de latência em endpoints de leitura",
    severity: "minor",
    startDaysAgo: 2,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Latência p95 acima do normal em rotas de leitura." },
      { offsetMinutes: 12, stage: "identificado", message: "Query sem índice adequado após migração recente." },
      { offsetMinutes: 38, stage: "monitorando", message: "Índice aplicado. Latência normalizando." },
      { offsetMinutes: 47, stage: "resolvido", message: "Latência estável nos níveis normais por 10 minutos." },
    ],
  },
  {
    id: "i-004",
    monitorId: "m-03",
    title: "Falha de replicação no banco secundário",
    severity: "major",
    startDaysAgo: 5,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Réplica de leitura parou de receber atualizações." },
      { offsetMinutes: 20, stage: "identificado", message: "Falha de conectividade entre primário e réplica." },
      { offsetMinutes: 95, stage: "monitorando", message: "Replicação restabelecida, sincronizando atraso acumulado." },
      { offsetMinutes: 130, stage: "resolvido", message: "Réplica sincronizada e consistente com o primário." },
    ],
  },
  {
    id: "i-005",
    monitorId: "m-04",
    title: "Cache expirando prematuramente em ativos estáticos",
    severity: "minor",
    startDaysAgo: 1,
    startHour: 20,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Taxa de cache miss acima de 40% na CDN." },
      { offsetMinutes: 15, stage: "identificado", message: "Configuração de TTL revertida por engano em deploy." },
      { offsetMinutes: 28, stage: "resolvido", message: "TTL corrigido. Taxa de acerto de cache normalizada." },
    ],
  },
  {
    id: "i-006",
    monitorId: "m-05",
    title: "Indisponibilidade total no login social",
    severity: "critical",
    startDaysAgo: 9,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Login via provedores sociais retornando erro em 100% das tentativas." },
      { offsetMinutes: 8, stage: "identificado", message: "Certificado do provedor OAuth expirou sem renovação automática." },
      { offsetMinutes: 40, stage: "monitorando", message: "Certificado renovado manualmente. Validando fluxo completo." },
      { offsetMinutes: 55, stage: "resolvido", message: "Login social operando normalmente." },
    ],
  },
  {
    id: "i-007",
    monitorId: "m-07",
    title: "Acúmulo de mensagens não processadas",
    severity: "minor",
    startDaysAgo: 3,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Fila de webhooks crescendo sem consumo correspondente." },
      { offsetMinutes: 25, stage: "identificado", message: "Worker consumidor travado após exceção não tratada." },
      { offsetMinutes: 70, stage: "resolvido", message: "Worker reiniciado. Fila drenada por completo." },
    ],
  },
  {
    id: "i-008",
    monitorId: "m-09",
    title: "Provedor SMTP rejeitando conexões",
    severity: "major",
    startDaysAgo: 14,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Envio de e-mails transacionais falhando por completo." },
      { offsetMinutes: 30, stage: "identificado", message: "Provedor SMTP com instabilidade confirmada em status page deles." },
      { offsetMinutes: 150, stage: "monitorando", message: "Provedor normalizado. Reenviando fila acumulada." },
      { offsetMinutes: 178, stage: "resolvido", message: "Fila de e-mails pendentes zerada." },
    ],
  },
  {
    id: "i-009",
    monitorId: "m-10",
    title: "Timeout intermitente em uploads de imagem",
    severity: "minor",
    startDaysAgo: 6,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Uploads acima de 5 MB expirando de forma intermitente." },
      { offsetMinutes: 18, stage: "identificado", message: "Timeout de gateway configurado abaixo do necessário." },
      { offsetMinutes: 39, stage: "resolvido", message: "Timeout ajustado. Uploads grandes concluindo normalmente." },
    ],
  },
  {
    id: "i-010",
    monitorId: "m-11",
    title: "Lentidão no carregamento de relatórios",
    severity: "minor",
    startDaysAgo: 10,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Painel de relatórios levando mais de 10s para carregar." },
      { offsetMinutes: 14, stage: "identificado", message: "Consulta agregando dados sem cache intermediário." },
      { offsetMinutes: 24, stage: "resolvido", message: "Cache de relatório implementado. Tempo de carga normalizado." },
    ],
  },
  {
    id: "i-011",
    monitorId: "m-12",
    title: "Fila de jobs travada por deploy incompleto",
    severity: "major",
    startDaysAgo: 4,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Jobs agendados não estão sendo processados." },
      { offsetMinutes: 22, stage: "identificado", message: "Deploy anterior não reiniciou o worker de processamento." },
      { offsetMinutes: 95, stage: "monitorando", message: "Worker reiniciado manualmente. Acompanhando taxa de processamento." },
      { offsetMinutes: 105, stage: "resolvido", message: "Fila normalizada, todos os jobs pendentes processados." },
    ],
  },
  {
    id: "i-012",
    monitorId: "m-02",
    title: "Certificado TLS expirado por poucos minutos",
    severity: "minor",
    startDaysAgo: 20,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Navegadores exibindo aviso de certificado inválido." },
      { offsetMinutes: 6, stage: "identificado", message: "Renovação automática de certificado falhou silenciosamente." },
      { offsetMinutes: 15, stage: "resolvido", message: "Certificado renovado manualmente e validado." },
    ],
  },
  {
    id: "i-013",
    monitorId: "m-01",
    title: "Pico de tráfego causou limitação de taxa agressiva",
    severity: "major",
    startDaysAgo: 25,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Clientes legítimos recebendo erro 429 em excesso." },
      { offsetMinutes: 10, stage: "identificado", message: "Limite de taxa configurado abaixo do esperado após novo cliente." },
      { offsetMinutes: 50, stage: "resolvido", message: "Limite ajustado para o novo volume de tráfego." },
    ],
  },
  {
    id: "i-014",
    monitorId: "m-03",
    title: "Consulta lenta impactando tempo de resposta",
    severity: "minor",
    startDaysAgo: 40,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Tempo de resposta do banco acima do normal em horário de pico." },
      { offsetMinutes: 35, stage: "resolvido", message: "Índice adicional aplicado à tabela mais consultada." },
    ],
  },
  {
    id: "i-015",
    monitorId: "m-06",
    title: "Latência elevada em confirmações de pagamento",
    severity: "minor",
    startDaysAgo: 33,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Confirmações de pagamento levando mais de 5s." },
      { offsetMinutes: 20, stage: "resolvido", message: "Parceiro normalizou tempo de resposta da API deles." },
    ],
  },
  {
    id: "i-016",
    monitorId: "m-04",
    title: "Nó de borda fora do ar em uma região",
    severity: "major",
    startDaysAgo: 60,
    resolved: true,
    updates: [
      { offsetMinutes: 0, stage: "investigando", message: "Usuários na região sul reportando falha ao carregar ativos." },
      { offsetMinutes: 15, stage: "identificado", message: "Nó de borda da região fora do ar." },
      { offsetMinutes: 70, stage: "resolvido", message: "Tráfego redirecionado e nó restabelecido." },
    ],
  },
];

export const incidents: Incident[] = specs
  .map(buildIncident)
  .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
