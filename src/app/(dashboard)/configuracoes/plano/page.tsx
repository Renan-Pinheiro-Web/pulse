import { UsageBar } from "@/components/dashboard/UsageBar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn, formatDate } from "@/lib/utils";
import { PLAN_OPTIONS, planUsage } from "@/server/data/team";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Plano" };

const numberFormatter = new Intl.NumberFormat("pt-BR");

export default function PlanPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-5 border border-line bg-panel p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-display text-lg font-medium text-ink">Plano Crescimento</h3>
              <Badge tone="pulse">Ativo</Badge>
            </div>
            <p className="text-sm text-muted">
              {planUsage.priceLabel} · renova em {formatDate(planUsage.renewsOn)}
            </p>
          </div>
          <Button variant="outline">Gerenciar cobrança</Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <UsageBar
            label="Monitores"
            used={planUsage.monitorsUsed}
            limit={planUsage.monitorsLimit}
            formatValue={(value) => numberFormatter.format(value)}
          />
          <UsageBar
            label="Verificações no mês"
            used={planUsage.checksUsed}
            limit={planUsage.checksLimit}
            formatValue={(value) => numberFormatter.format(value)}
          />
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-base font-medium text-ink">Comparar planos</h3>
        <div className="grid gap-px bg-line sm:grid-cols-3">
          {PLAN_OPTIONS.map((option) => {
            const isCurrent = option.tier === planUsage.tier;

            return (
              <div
                key={option.tier}
                className={cn("space-y-4 bg-panel p-5", isCurrent && "ring-1 ring-inset ring-pulse")}
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-base font-medium text-ink">{option.label}</p>
                  {isCurrent ? <Badge tone="pulse">Atual</Badge> : null}
                </div>
                <p className="font-mono text-2xl text-ink">{option.price}</p>
                <ul className="space-y-1.5 text-sm text-muted">
                  <li>Até {option.monitors} monitores</li>
                  <li>{option.checks}</li>
                </ul>
                <Button variant={isCurrent ? "outline" : "primary"} block disabled={isCurrent}>
                  {isCurrent ? "Plano atual" : "Escolher plano"}
                </Button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
