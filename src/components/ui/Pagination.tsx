"use client";

import { Button } from "@/components/ui/Button";
import { useQueryParams } from "@/hooks/use-query-params";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({ page, pageCount, total }: { page: number; pageCount: number; total: number }) {
  const { setParams } = useQueryParams();
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Paginação" className="flex items-center justify-between gap-4 pt-2">
      <p className="font-mono text-xs text-muted">
        Página {page} de {pageCount} · {total} itens
      </p>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setParams({ pagina: page - 1 })} aria-label="Página anterior">
          <ChevronLeft className="size-4" aria-hidden />
          Anterior
        </Button>
        <Button variant="outline" size="sm" disabled={page >= pageCount} onClick={() => setParams({ pagina: page + 1 })} aria-label="Próxima página">
          Próxima
          <ChevronRight className="size-4" aria-hidden />
        </Button>
      </div>
    </nav>
  );
}
