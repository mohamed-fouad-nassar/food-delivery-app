import { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";

export const QUERY_KEYS = {
  user: ["user"],
  restaurants: ["restaurants"],
  restaurantDetails: (id: string) => ["restaurants", id],
  restaurantMenuCategories: (id: string) => [
    "restaurants",
    id,
    "menu-categories",
  ],
  restaurantMenuCategoryItems: (restaurantId: string, categoryId: string) => [
    "restaurants",
    restaurantId,
    "menu-categories",
    categoryId,
  ],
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
