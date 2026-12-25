const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public site origin. Set `NEXT_PUBLIC_SITE_URL` to your real domain in production. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProductionHost ? `https://${vercelProductionHost}` : "http://localhost:3000");
