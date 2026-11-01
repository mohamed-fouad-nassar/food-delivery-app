import { useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  Select,
  SelectItem,
  SelectValue,
  SelectTrigger,
  SelectContent,
} from "@/components/ui/select";
import type {
  MenuCategory,
  MenuCategoryStatus,
} from "@/features/restaurants/types";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { QueryState } from "@/components/query-state";
import { useCurrentUser } from "@/features/auth/useCurrentUser";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useDashboardMenuCategories } from "@/features/dashboard/menu-categories/useDashboardMenuCategories";
import MenuCategoryRow from "@/features/dashboard/menu-categories/menu-category-row";
import MenuCategoryCard from "@/features/dashboard/menu-categories/menu-category-card";

type SortOrder = "name-asc" | "name-desc" | "order-asc" | "order-desc";

type MenuCategoriesListProps = {
  search: string;
  status: MenuCategoryStatus | "all";
  sort: SortOrder;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
};

function getSortedCategories(categories: MenuCategory[], sort: SortOrder) {
  return [...categories].sort((a, b) => {
    switch (sort) {
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "order-asc":
        return a.displayOrder - b.displayOrder;
      case "order-desc":
        return b.displayOrder - a.displayOrder;
    }
  });
}

export default function MenuCategoriesList({
  search,
  status,
  sort,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: MenuCategoriesListProps) {
  const {
    isLoading: isLoadingUser,
    data: userData,
    isRestoring,
  } = useCurrentUser();
  const { isLoading, error, data } = useDashboardMenuCategories(
    userData?.user.restaurant?.id,
  );
  const filteredCategories = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();
    const matchingCategories = (data ?? []).filter((category) => {
      const matchesSearch =
        !normalizedSearch ||
        category.name.toLocaleLowerCase().includes(normalizedSearch) ||
        category.id.toLocaleLowerCase().includes(normalizedSearch);
      const matchesStatus = status === "all" || category.status === status;
      return matchesSearch && matchesStatus;
    });

    return getSortedCategories(matchingCategories, sort);
  }, [data, search, sort, status]);
  const pageCount = Math.max(
    1,
    Math.ceil(filteredCategories.length / pageSize),
  );
  const currentPage = Math.min(page, pageCount);
  const pageCategories = filteredCategories.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const firstItem =
    filteredCategories.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItem = Math.min(currentPage * pageSize, filteredCategories.length);

  useEffect(() => {
    if (data !== undefined && page !== currentPage) onPageChange(currentPage);
  }, [currentPage, data, onPageChange, page]);

  return (
    <Card className="py-2 gap-0">
      <CardContent className="pt-5">
        <QueryState
          error={error}
          isLoading={isLoading || isLoadingUser || isRestoring}
          hasData={data !== undefined}
          isEmpty={pageCategories.length === 0}
          emptyMessage={
            data?.length === 0
              ? "No menu Categories Yet"
              : "No categories match your search or filters."
          }
        >
          <div className="hidden overflow-x-auto md:block">
            <DataTable
              data={pageCategories}
              titles={["Id", "Name", "Status", "Actions"]}
            >
              {(item) => <MenuCategoryRow item={item} key={item.id} />}
            </DataTable>
          </div>

          <div className="grid gap-3 md:hidden">
            {pageCategories.map((item) => (
              <MenuCategoryCard item={item} key={item.id} />
            ))}
          </div>
        </QueryState>
      </CardContent>

      {data !== undefined && data.length > 0 && (
        <CardFooter className="flex-col gap-4 border-t py-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {firstItem}–{lastItem} of {filteredCategories.length}{" "}
            categories
          </p>
          <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:justify-end">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="whitespace-nowrap">Rows per page</span>
              <Select
                value={String(pageSize)}
                onValueChange={(value) => onPageSizeChange(Number(value))}
              >
                <SelectTrigger
                  aria-label="Rows per page"
                  className="w-20"
                  size="sm"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[5, 10, 20].map((size) => (
                    <SelectItem key={size} value={String(size)}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <Button
                aria-label="Previous page"
                disabled={currentPage <= 1}
                onClick={() => onPageChange(currentPage - 1)}
                size="icon"
                variant="outline"
              >
                <ChevronLeft />
              </Button>
              <span className="min-w-20 text-center text-sm text-muted-foreground">
                Page {currentPage} of {pageCount}
              </span>
              <Button
                aria-label="Next page"
                disabled={currentPage >= pageCount}
                onClick={() => onPageChange(currentPage + 1)}
                size="icon"
                variant="outline"
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
