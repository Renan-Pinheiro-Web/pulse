"use client";

import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input, Select } from "@/components/ui/Input";
import { useDebouncedParam } from "@/hooks/use-debounced-param";
import { useQueryParams } from "@/hooks/use-query-params";
import { SEVERITY_LABELS } from "@/lib/constants";
import { INCIDENT_SEVERITIES } from "@/types";
import { Search } from "lucide-react";

export function IncidentFilters() {
  const { get, setParams } = useQueryParams();
  const search = useDebouncedParam("busca");

  const hasFilters = Boolean(get("busca") || get("severidade"));

  return (
    <div className="grid gap-4 border border-line bg-panel p-4 sm:grid-cols-2 lg:grid-cols-3">
      <Field label="Buscar" htmlFor="busca" className="sm:col-span-2 lg:col-span-1">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <Input
            id="busca"
            type="search"
            value={search.value}
            onChange={(event) => search.update(event.target.value)}
            placeholder="Título ou código"
            className="pl-9"
          />
        </div>
      </Field>

      <Field label="Severidade" htmlFor="severidade">
        <Select
          id="severidade"
          value={get("severidade")}
          onChange={(event) => setParams({ severidade: event.target.value })}
        >
          <option value="">Todas</option>
          {INCIDENT_SEVERITIES.map((severity) => (
            <option key={severity} value={severity}>
              {SEVERITY_LABELS[severity]}
            </option>
          ))}
        </Select>
      </Field>

      {hasFilters ? (
        <div className="flex items-end sm:col-span-2 lg:col-span-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              search.reset();
              setParams({ busca: "", severidade: "", pagina: "" });
            }}
          >
            Limpar filtros
          </Button>
        </div>
      ) : null}
    </div>
  );
}
