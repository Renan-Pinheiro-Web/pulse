"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const buildHref = useCallback(
    (changes: Record<string, string | number | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(changes)) {
        if (value === undefined || value === "") params.delete(key);
        else params.set(key, String(value));
      }

      if (!("pagina" in changes)) params.delete("pagina");

      const query = params.toString();
      return query ? `${pathname}?${query}` : pathname;
    },
    [pathname, searchParams],
  );

  const setParams = useCallback(
    (changes: Record<string, string | number | undefined>) => {
      router.push(buildHref(changes), { scroll: false });
    },
    [buildHref, router],
  );

  const get = useCallback((key: string) => searchParams.get(key) ?? "", [searchParams]);

  return { get, setParams, buildHref, searchParams };
}
