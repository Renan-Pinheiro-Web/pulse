"use client";

import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input, Select } from "@/components/ui/Input";
import { useDebouncedParam } from "@/hooks/use-debounced-param";
import { useQueryParams } from "@/hooks/use-query-params";
import { CATEGORY_LABELS, MONITOR_STATUS_LABELS } from "@/lib/constants";
import { MONITOR_CATEGORIES } from "@/types";
import { Search } from "lucide-react";

export function MonitorFilters() {
  const { get, setParams } = useQueryParams();
  const search = useDebouncedParam("busca");

  const hasFilters = Boolean(get("busca") || get("categoria") || get("status"));

  return (
    <div className="grid gap-4 border border-line bg-panel p-4 sm:grid-cols-2 lg:grid-cols-4">
      <Field label="Buscar" htmlFor="busca" className="sm:col-span-2 lg:col-span-1">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <Input
            id="busca"
            type="search"
            value={search.value}
            onChange={(event) => search.update(event.target.value)}
            placeholder="Nome ou URL"
            className="pl-9"
          />
        </div>
      </Field>

      <Field label="Categoria" htmlFor="categoria">
        <Select id="categoria" value={get("categoria")} onChange={(event) => setParams({ categoria: event.target.value })}>
          <option value="">Todas</option>
          {MONITOR_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {CATEGORY_LABELS[category]}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="Status" htmlFor="status">
        <Select id="status" value={get("status")} onChange={(event) => setParams({ status: event.target.value })}>
          <option value="">Todos</option>
          <option value="operational">{MONITOR_STATUS_LABELS.operational}</option>
          <option value="degraded">{MONITOR_STATUS_LABELS.degraded}</option>
          <option value="down">{MONITOR_STATUS_LABELS.down}</option>
        </Select>
      </Field>

      {hasFilters ? (
        <div className="sm:col-span-2 lg:col-span-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              search.reset();
              setParams({ busca: "", categoria: "", status: "", pagina: "" });
            }}
          >
            Limpar filtros
          </Button>
        </div>
      ) : null}
    </div>
  );
}
