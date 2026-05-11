export const brand = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME ?? "Capital Forward",
  phone: process.env.NEXT_PUBLIC_BRAND_PHONE ?? "(555) 123-4567",
  email: process.env.NEXT_PUBLIC_BRAND_EMAIL ?? "apply@example.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"
} as const;
