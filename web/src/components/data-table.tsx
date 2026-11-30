import type { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type DataTableProps<T> = {
  data: T[];
  titles: string[];
  children: (item: T) => ReactNode;
};

function DataTableHeader({ titles }: { titles: string[] }) {
  return (
    <TableHeader>
      <TableRow>
        {titles.map((title, index) => (
          <TableHead
            key={`${title}-${index}`}
            className={[
              title === "Id" ? "w-25" : "",
              index === titles.length - 1 ? "text-right" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {title}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}

export function DataTable<T>({ data, titles, children }: DataTableProps<T>) {
  return (
    <Table>
      <DataTableHeader titles={titles} />
      <TableBody>{data.map(children)}</TableBody>
    </Table>
  );
}
