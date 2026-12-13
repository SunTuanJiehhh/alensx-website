export const SITE_URL = new URL(process.env.SITE_URL || (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "https://a-lens.com")).origin;
