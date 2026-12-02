/**
 * Public base URL used for metadata, canonical links, sitemaps and the
 * OpenRouter referer header. NEXT_PUBLIC_SITE_URL wins so a custom domain can
 * be set; otherwise Render's own URL is used at runtime.
 */
export function siteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    "http://localhost:3000";

  return configured.replace(/\/+$/, "");
}
