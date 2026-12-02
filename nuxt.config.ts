export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  devtools: { enabled: false },
  nitro: { preset: "node-server" },
  routeRules: {
    "/account": { headers: { "cache-control": "private, no-store" } },
  },
});
