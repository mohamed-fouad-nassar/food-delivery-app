import { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";

export const QUERY_KEYS = {
  user: ["user"],
  restaurants: ["restaurants"],
  restaurantDetails: (restaurantId: string) => ["restaurants", restaurantId],
  restaurantMenuCategories: (restaurantId: string | undefined) => [
    "restaurants",
    restaurantId,
    "menu-categories",
  ],
  restaurantMenuCategoryItems: (categoryId: string) => [
    "menu-categories",
    categoryId,
    "items",
  ],
  dashboard: {
    menuCategories: (restaurantId: string | undefined) => [
      "dashboard",
      "restaurants",
      restaurantId,
      "menu-categories",
    ],
    menuCategoryItems: (categoryId: string) => [
      "dashboard",
      "menu-categories",
      categoryId,
      "items",
    ],
    menuCategoryDetails: (categoryId: string | undefined) => [
      "dashboard",
      "menu-categories",
      categoryId,
    ],
    menuItemDetails: (itemId: string | undefined) => [
      "dashboard",
      "menu-items",
      itemId,
    ],
  },
} as const;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 60 * 24, // 24 hours
    },
  },
});

const localStoragePersister = createSyncStoragePersister({
  storage: window.localStorage,
});

export {
  queryClient,
  ReactQueryDevtools,
  localStoragePersister,
  PersistQueryClientProvider,
};
