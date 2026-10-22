import { useSearchParams } from "react-router";

import { QueryState } from "@/components/query-state";
import type { MenuCategory } from "@/features/restaurants/types";
import { useMenuCategories } from "@/features/restaurants/useMenuCategories";
import { RestaurantMenuDetails } from "@/features/restaurants/restaurant-menu-details";
import { RestaurantMenuCategories } from "@/features/restaurants/restaurant-menu-categories";

export default function RestaurantMenu({
  restaurantId,
}: {
  restaurantId: string;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");

  const setCategory = (key: string, value: string) => {
    setSearchParams((prev) => {
      if (value) prev.set(key, value);
      else prev.delete(key);
      return prev;
    });
  };

  const { isLoading, data, error } = useMenuCategories(restaurantId);

  return (
    <>
      <QueryState
        error={error}
        isLoading={isLoading}
        hasData={data !== undefined}
        isEmpty={data?.length === 0}
        emptyMessage="There is no categories yet"
      >
        <RestaurantMenuCategories
          category={category}
          setCategory={setCategory}
          data={data as MenuCategory[]}
        />
        <RestaurantMenuDetails
          categoryId={category ?? (data?.at(0)?.id as string)}
          restaurantId={restaurantId}
        />
      </QueryState>
    </>
  );
}
