import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";
import type { MetadataRoute } from "next";
import { SAMPLE_PRODUCTS, buildSellerSlug } from "@/lib/preview-data";
import type { Database } from "@/lib/supabase/database.types";

function getSiteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://unilak-mart.vercel.app");
  return raw.replace(/\/$/, "");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/masuk`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/daftar`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/lupa-sandi`, changeFrequency: "monthly", priority: 0.2 },
  ];

  const listingSlugs = new Map<string, string | undefined>();
  const sellerSlugs = new Set<string>();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    try {
      const supabase = createSupabaseJsClient<Database>(url, key, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      const { data } = await supabase
        .from("listings")
        .select("slug, updated_at, seller_id, seed_seller_name")
        .eq("status", "Aktif")
        .order("updated_at", { ascending: false })
        .limit(500);

      for (const row of data ?? []) {
        listingSlugs.set(row.slug, row.updated_at);
        if (row.seller_id || row.seed_seller_name) {
          sellerSlugs.add(
            buildSellerSlug(row.seed_seller_name ?? "penjual", row.seller_id)
          );
        }
      }
    } catch {
      // Fallback ke data pratinjau lokal jika query gagal
    }
  }

  if (listingSlugs.size === 0) {
    for (const item of SAMPLE_PRODUCTS) {
      if (!item.hidden) {
        listingSlugs.set(item.id, item.createdAt);
        sellerSlugs.add(buildSellerSlug(item.sellerName, item.sellerId));
      }
    }
  }

  for (const [slug, updatedAt] of listingSlugs.entries()) {
    entries.push({
      url: `${siteUrl}/listing/${slug}`,
      ...(updatedAt ? { lastModified: new Date(updatedAt) } : {}),
      changeFrequency: "daily",
      priority: 0.8,
    });
  }

  for (const sellerSlug of sellerSlugs) {
    entries.push({
      url: `${siteUrl}/penjual/${sellerSlug}`,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  return entries;
}
