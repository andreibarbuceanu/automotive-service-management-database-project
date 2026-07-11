export const API_BASE_URL =
  import.meta.env.VITE_API_URL?.trim() ||
  "http://localhost:3001";

export const MANAGER_USERNAME =
  import.meta.env.VITE_MANAGER_USERNAME?.trim() ||
  "manager-demo";

export const MANAGER_PASSWORD =
  import.meta.env.VITE_MANAGER_PASSWORD?.trim() ||
  "change-me-local-demo";
