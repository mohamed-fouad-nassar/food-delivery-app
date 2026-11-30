import { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { isAxiosError } from "axios";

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
    allMenuItems: ["dashboard", "menu-items"],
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
    menuItemStats: (itemId: string | undefined) => [
      "dashboard",
      "menu-items",
      itemId,
      "stats",
    ],
  },
} as const;

function shouldRetry(failureCount: number, error: unknown) {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  if (status && status >= 400 && status < 500) return false;
  return failureCount < 3;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 60 * 24, // keep 24 hours
      staleTime: 1000 * 60, // data is fresh for 60s
      refetchOnWindowFocus: false,
      retry: shouldRetry,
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
