"use client";

import { useCallback, useRef, useState } from "react";
import { useQueryParams } from "@/hooks/use-query-params";

export function useDebouncedParam(key: string, delay = 350) {
  const { get, setParams } = useQueryParams();
  const [value, setValue] = useState(() => get(key));
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const update = useCallback(
    (next: string) => {
      setValue(next);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setParams({ [key]: next }), delay);
    },
    [delay, key, setParams],
  );

  const reset = useCallback(() => {
    setValue("");
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return { value, update, reset };
}
