import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type Column<T> = {
  key: string;
  header: string;
  align?: "left" | "right";
  cellClassName?: string;
  render: (item: T) => ReactNode;
};

export function DataTable<T>({
  data,
  columns,
  getRowKey,
  caption,
}: {
  data: T[];
  columns: Array<Column<T>>;
  getRowKey: (item: T) => string;
  caption?: string;
}) {
  return (
    <div className="overflow-x-auto border border-line bg-panel">
      <table className="w-full min-w-[38rem] border-collapse text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-line">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  "tag px-4 py-3 text-left font-normal",
                  column.align === "right" && "text-right",
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={getRowKey(item)} className="border-b border-line/60 last:border-0 hover:bg-panel-raised/60">
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={cn(
                    "px-4 py-3 align-middle",
                    column.align === "right" && "text-right",
                    column.cellClassName,
                  )}
                >
                  {column.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
