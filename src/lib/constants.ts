// Global constants for the application

export const APP_CONFIG = {
  name: "Office Reservation",
  description: "Premium office space booking platform for modern businesses",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  version: "1.0.0",
} as const;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  PROFILE: "/profile",
  BOOKING: "/booking",
  PAYMENT: "/payment",
  CITIES: "/cities",
  OFFICES: "/offices",
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
    LOGOUT: "/api/auth/logout",
  },
  BOOKINGS: {
    CREATE: "/api/bookings",
    GET_ALL: "/api/bookings",
    GET_BY_ID: (id: string) => `/api/bookings/${id}`,
  },
  PAYMENTS: {
    CREATE_SESSION: "/api/payments/create-session",
    WEBHOOK: "/api/payments/webhooks/stripe",
  },
  AVAILABILITY: "/api/availability",
} as const;

export const STRIPE_CONFIG = {
  publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "",
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
} as const;

export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.2,
    normal: 0.3,
    slow: 0.5,
  },
  ease: "easeInOut",
  stagger: 0.1,
} as const;

export const BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;
