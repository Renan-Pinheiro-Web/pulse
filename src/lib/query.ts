import type { Paginated } from "@/types";

export type SortDirection = "asc" | "desc";

export type QueryOptions<T> = {
  search?: { term?: string; fields: Array<keyof T> };
  match?: Partial<Record<keyof T, string | undefined>>;
  sort?: { field: keyof T; direction: SortDirection };
  page?: number;
  pageSize?: number;
};

const normalize = (value: unknown) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const compare = (a: unknown, b: unknown) => {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return normalize(a).localeCompare(normalize(b));
};

export const paginate = <T>(items: T[], page: number, pageSize: number): Paginated<T> => {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);

  return {
    items: items.slice((current - 1) * pageSize, current * pageSize),
    total: items.length,
    page: current,
    pageSize,
    pageCount,
  };
};

export function queryCollection<T>(source: T[], options: QueryOptions<T> = {}): Paginated<T> {
  const { search, match, sort, page = 1, pageSize = 10 } = options;

  let items = [...source];

  if (search?.term) {
    const term = normalize(search.term);
    items = items.filter((item) =>
      search.fields.some((field) => normalize(item[field]).includes(term)),
    );
  }

  if (match) {
    for (const [field, expected] of Object.entries(match)) {
      if (!expected) continue;
      items = items.filter((item) => item[field as keyof T] === expected);
    }
  }

  if (sort) {
    const direction = sort.direction === "desc" ? -1 : 1;
    items.sort((a, b) => compare(a[sort.field], b[sort.field]) * direction);
  }

  return paginate(items, page, pageSize);
}
