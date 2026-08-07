import { describe, expect, it } from "vitest";
import { queryCollection } from "@/lib/query";

type Row = { id: string; name: string; url: string; category: string };

const rows: Row[] = [
  { id: "1", name: "API pública", url: "api.app", category: "core" },
  { id: "2", name: "Banco primário", url: "db.internal", category: "infra" },
  { id: "3", name: "CDN de ativos", url: "cdn.app", category: "infra" },
  { id: "4", name: "Gateway de pagamento", url: "pay.com", category: "terceiros" },
];

describe("queryCollection", () => {
  it("busca ignorando acentuação", () => {
    const result = queryCollection(rows, { search: { term: "publica", fields: ["name"] } });
    expect(result.items).toHaveLength(1);
    expect(result.items[0].id).toBe("1");
  });

  it("filtra por correspondência exata", () => {
    const result = queryCollection(rows, { match: { category: "infra" } });
    expect(result.items).toHaveLength(2);
  });

  it("ignora filtros vazios", () => {
    const result = queryCollection(rows, { match: { category: undefined } });
    expect(result.items).toHaveLength(4);
  });

  it("pagina e corrige página fora do intervalo", () => {
    const result = queryCollection(rows, { page: 9, pageSize: 2 });
    expect(result.page).toBe(2);
    expect(result.pageCount).toBe(2);
  });
});
