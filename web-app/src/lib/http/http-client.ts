/**
 * Browser-only axios instance. Do not import from Server Components, Route Handlers,
 * or Server Actions — use `@/lib/supabase/server` and fetch/server-side clients there.
 */
import axios from "axios";

import setupInterceptorsTo from "./http-client-interceptors";

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default setupInterceptorsTo(instance);