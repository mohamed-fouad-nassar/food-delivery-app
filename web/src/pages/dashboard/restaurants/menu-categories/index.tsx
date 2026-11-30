import { Plus, Search } from "lucide-react";
import { Link, useSearchParams } from "react-router";

import { PATHS } from "@/paths";
import {
  Select,
  SelectItem,
  SelectValue,
  SelectContent,
  SelectTrigger,
} from "@/components/ui/select";
import {
  MENU_CATEGORY_STATUSES,
  type MenuCategoryStatus,
} from "@/features/restaurants/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import DashboardPageHeader from "@/components/dashboard-page-header";
import MenuCategoriesList from "@/features/dashboard/menu-categories/menu-categories-list";

type SortOrder = "name-asc" | "name-desc" | "order-asc" | "order-desc";

const validSortOrders: SortOrder[] = [
  "name-asc",
  "name-desc",
  "order-asc",
  "order-desc",
];
const validPageSizes = [5, 10, 20];

function parsePositiveInteger(value: string | null, fallback: number) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export default function DashboardMenuCategories() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const rawStatus = searchParams.get("status");
  const status = MENU_CATEGORY_STATUSES.includes(
    rawStatus as MenuCategoryStatus,
  )
    ? (rawStatus as MenuCategoryStatus)
    : "all";
  const rawSort = searchParams.get("sort");
  const sort = validSortOrders.includes(rawSort as SortOrder)
    ? (rawSort as SortOrder)
    : "name-asc";
  const rawPageSize = parsePositiveInteger(searchParams.get("pageSize"), 10);
  const pageSize = validPageSizes.includes(rawPageSize) ? rawPageSize : 10;
  const page = parsePositiveInteger(searchParams.get("page"), 1);

  function updateParams(
    updates: Record<string, string | null>,
    replace = true,
  ) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        Object.entries(updates).forEach(([key, value]) => {
          if (value === null || value === "") next.delete(key);
          else next.set(key, value);
        });
        return next;
      },
      { replace },
    );
  }

  function updateFilter(key: string, value: string | null) {
    updateParams({ [key]: value, page: "1" });
  }

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Menu Categories"
        description="Manage and organize your restaurant's menu categories."
      >
        <Button
          nativeButton={false}
          render={<Link to={PATHS.RESTAURANT.MENU_CATEGORIES.CREATE} />}
        >
          <Plus />
          Create New Category
        </Button>
      </DashboardPageHeader>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search menu categories"
            className="pl-9!"
            placeholder="Search categories..."
            value={search}
            onChange={(event) =>
              updateFilter("search", event.currentTarget.value)
            }
          />
        </div>

        <Select
          value={status}
          onValueChange={(value) =>
            updateFilter("status", value === "all" ? null : value)
          }
        >
          <SelectTrigger
            aria-label="Filter by status"
            className="w-full sm:w-44"
          >
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {MENU_CATEGORY_STATUSES.map((categoryStatus) => (
              <SelectItem key={categoryStatus} value={categoryStatus}>
                {categoryStatus}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={sort}
          onValueChange={(value) => updateFilter("sort", value)}
        >
          <SelectTrigger
            aria-label="Sort menu categories"
            className="w-full sm:w-48"
          >
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc">Name (A–Z)</SelectItem>
            <SelectItem value="name-desc">Name (Z–A)</SelectItem>
            <SelectItem value="order-asc">Display order (ascending)</SelectItem>
            <SelectItem value="order-desc">
              Display order (descending)
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <MenuCategoriesList
        search={search}
        status={status}
        sort={sort}
        page={page}
        pageSize={pageSize}
        onPageChange={(nextPage) =>
          updateParams({ page: String(nextPage) }, false)
        }
        onPageSizeChange={(nextPageSize) =>
          updateParams({ pageSize: String(nextPageSize), page: "1" })
        }
      />
    </div>
  );
}
