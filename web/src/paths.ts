export const PATHS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    RESET_PASSWORD: "/auth/reset-password",
    FORGET_PASSWORD: "/auth/forget-password",
    USER_ACTIVATION: "/auth/user-activation",
  },

  APP: {
    HOME: "/app",
    RESTAURANTS: "/app/restaurants",
    RESTAURANT_DETAILS: (id: string) => `/app/restaurants/${id}`,
    CUISINES: "/app/cuisines",
    CONTACT: "/app/contact",
    PROFILE: "/app/profile",
    ORDERS: "/app/orders",
    ORDER_DETAILS: (id: string) => `/app/orders/${id}`,
    SETTINGS: "/app/settings",
  },

  DELIVERY: {
    HOME: "/delivery",
    ORDERS: {
      INDEX: "/delivery/orders",
      DETAILS: (id: string) => `/delivery/orders/${id}`,
    },
  },

  RESTAURANT: {
    HOME: "/restaurant",
    DETAILS: "/restaurant/details",
    MENU_CATEGORIES: {
      INDEX: "/restaurant/menu-categories",
      DETAILS: (id: string) => `/restaurant/menu-categories/${id}`,
      UPDATE: (id: string) => `/restaurant/menu-categories/${id}/edit`,
      CREATE: "/restaurant/menu-categories/create",
    },
    MENU_ITEMS: {
      INDEX: "/restaurant/menu-item",
      CREATE: "/restaurant/menu-item/create",
      DETAILS: (id: string) => `/restaurant/menu-item/${id}`,
      UPDATE: (id: string) => `/restaurant/menu-item/${id}/edit`,
    },
    ORDERS: {
      INDEX: "/restaurant/orders",
      DETAILS: (id: string) => `/restaurant/orders/${id}`,
    },
  },
};
