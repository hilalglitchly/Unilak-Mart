import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  EDITABLE_LISTING_CATEGORIES,
  EN_CATEGORY_LABELS,
  FACULTIES,
  INITIAL_COD_SPOTS,
  SAMPLE_PRODUCTS,
  buildCatalogQuery,
  buildSellerSlug,
  buildWhatsAppUrl,
  extractListingPhotoPaths,
  formatRupiah,
  getDisplayLabel,
  getFacultyFullName,
  isOptimizableImageUrl,
  matchesPriceFilter,
  normalizeFacultyCode,
  parseCatalogQuery,
} from "../src/lib/preview-data.ts";
import { runMarketplaceMaintenance } from "../src/lib/marketplace-maintenance.ts";
import { resolveSafeRedirectPath } from "../src/lib/auth-redirect.ts";

const ROOT = process.cwd();

test("formatRupiah formats zero and positive IDR values in ID and EN locales", () => {
  assert.equal(formatRupiah(0), "Rp 0 (Gratis)");
  assert.equal(formatRupiah(0, "en"), "Rp 0 (Free)");
  assert.match(formatRupiah(45000), /^Rp\s*45\.000$/);
});

test("buildWhatsAppUrl normalizes local Indonesian numbers and encodes order details", () => {
  const url = buildWhatsAppUrl("0812-0000-1199", "UM-101", "Kalkulus Dasar");
  assert.match(url, /^https:\/\/wa\.me\/6281200001199\?text=/);
  assert.match(url, /UM-101/);
  assert.match(url, /Kalkulus%20Dasar/);
});

test("editable listing categories exclude 'semua' and preserve label parity", () => {
  assert.ok(!EDITABLE_LISTING_CATEGORIES.some((cat) => cat.id === "semua"));
  assert.ok(EDITABLE_LISTING_CATEGORIES.length >= 6);
  for (const cat of EDITABLE_LISTING_CATEGORIES) {
    assert.ok(EN_CATEGORY_LABELS[cat.id]);
    assert.equal(getDisplayLabel("id", cat.id, EN_CATEGORY_LABELS), cat.id);
    assert.equal(
      getDisplayLabel("en", cat.id, EN_CATEGORY_LABELS),
      EN_CATEGORY_LABELS[cat.id]
    );
  }
  assert.ok(SAMPLE_PRODUCTS.length >= 15);
  assert.ok(INITIAL_COD_SPOTS.some((spot) => spot.active));
});

test("runMarketplaceMaintenance invokes lifecycle RPC and purges overdue rejected KTM files", async () => {
  const removedPaths = [];
  const ktmUpdates = [];
  const profileUpdates = [];

  const mockAdminClient = {
    rpc: async (fnName) => {
      assert.equal(fnName, "run_marketplace_maintenance");
      return {
        data: { expired_orders: 2, completed_orders: 3 },
        error: null,
      };
    },
    from: (table) => {
      if (table === "ktm_verifications") {
        return {
          select: () => ({
            in: (col, vals) => {
              assert.equal(col, "status");
              assert.deepEqual(vals, ["Terverifikasi", "Ditolak"]);
              return {
                is: () => ({
                  not: () => ({
                    lte: async () => ({
                      data: [
                        {
                          id: "ktm-row-1",
                          user_id: "user-123",
                          photo_path: "user-123/ktm-old.jpg",
                        },
                      ],
                    }),
                  }),
                }),
              };
            },
          }),
          update: (values) => ({
            in: async (_col, ids) => {
              ktmUpdates.push({ values, ids });
              return { error: null };
            },
          }),
        };
      }

      if (table === "profiles") {
        return {
          update: (values) => ({
            eq: () => ({
              eq: async () => {
                profileUpdates.push(values);
                return { error: null };
              },
            }),
          }),
        };
      }

      throw new Error(`Unexpected table: ${table}`);
    },
    storage: {
      from: (bucket) => {
        assert.equal(bucket, "ktm-documents");
        return {
          remove: async (paths) => {
            removedPaths.push(...paths);
            return { error: null };
          },
        };
      },
    },
  };

  const summary = await runMarketplaceMaintenance(mockAdminClient);
  assert.deepEqual(summary, {
    expiredOrders: 2,
    completedOrders: 3,
    deletedRejectedKtmFiles: 1,
  });
  assert.deepEqual(removedPaths, ["user-123/ktm-old.jpg"]);
  assert.equal(ktmUpdates.length, 1);
  assert.equal(profileUpdates.length, 1);
});

test("vercel.json and realtime migration declare production lifecycle and publication settings", () => {
  const vercelConfig = JSON.parse(
    fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8")
  );
  assert.ok(Array.isArray(vercelConfig.crons));
  assert.ok(
    vercelConfig.crons.some((c) => c.path === "/api/cron/maintenance" && Boolean(c.schedule))
  );

  const realtimeSql = fs.readFileSync(
    path.join(ROOT, "supabase/migrations/20261122000002_enable_realtime.sql"),
    "utf8"
  );
  for (const tbl of ["notifications", "orders", "listings", "ktm_verifications"]) {
    assert.match(realtimeSql, new RegExp(tbl));
  }
});

test("resolveSafeRedirectPath permits internal paths and blocks open redirects or auth loops", () => {
  assert.equal(resolveSafeRedirectPath("/admin"), "/admin");
  assert.equal(
    resolveSafeRedirectPath("/listing/kopi-risol-umkm?cod=1#form"),
    "/listing/kopi-risol-umkm?cod=1#form"
  );
  assert.equal(resolveSafeRedirectPath("https://evil.example"), "/");
  assert.equal(resolveSafeRedirectPath("//evil.example/admin"), "/");
  assert.equal(resolveSafeRedirectPath("/\\evil.example"), "/");
  assert.equal(resolveSafeRedirectPath("/masuk"), "/");
  assert.equal(resolveSafeRedirectPath("/daftar?ref=1"), "/");
  assert.equal(resolveSafeRedirectPath("/lupa-sandi"), "/");
  assert.equal(resolveSafeRedirectPath(null, "/profil"), "/profil");
});

test("buildSellerSlug preserves UUID seller IDs and slugifies seeded seller names", () => {
  const uid = "209a8ac4-a87c-4835-a40a-18bd3f97b6a9";
  assert.equal(buildSellerSlug("M Hilal Akram", uid), uid);
  assert.equal(buildSellerSlug("Lapak Kopi FEB"), "lapak-kopi-feb");
  assert.equal(buildSellerSlug("Studio Slide & Desain!"), "studio-slide-desain");
  assert.equal(buildSellerSlug("   "), "penjual-unilak");
});

test("extractListingPhotoPaths extracts deduplicated storage paths and ignores non-bucket URLs", () => {
  const paths = extractListingPhotoPaths([
    "https://demo.supabase.co/storage/v1/object/public/listing-photos/uid-1/buku-1.jpg?t=99",
    "https://demo.supabase.co/storage/v1/object/public/listing-photos/uid-1/buku-1.jpg",
    "data:image/jpeg;base64,/9j/4AAQ",
    "https://example.com/other.png",
  ]);
  assert.deepEqual(paths, ["uid-1/buku-1.jpg"]);
});

test("faculty helpers normalize legacy names, include FIA/Fadiksi/Pascasarjana, and resolve full labels", () => {
  assert.ok(FACULTIES.includes("FT"));
  assert.ok(FACULTIES.includes("Fahutsains"));
  assert.ok(FACULTIES.includes("Fadiksi"));
  assert.ok(FACULTIES.includes("FIA"));
  assert.ok(FACULTIES.includes("Pascasarjana"));
  assert.ok(!FACULTIES.includes("Teknik"));
  assert.ok(!FACULTIES.includes("Kehutanan"));
  assert.ok(!FACULTIES.includes("FKIP"));
  assert.equal(normalizeFacultyCode("Teknik"), "FT");
  assert.equal(normalizeFacultyCode("Kehutanan"), "Fahutsains");
  assert.equal(normalizeFacultyCode("FKIP"), "Fadiksi");
  assert.equal(getFacultyFullName("FT"), "Fakultas Teknik");
  assert.equal(getFacultyFullName("Fahutsains"), "Fakultas Kehutanan dan Sains");
  assert.equal(getFacultyFullName("Fadiksi"), "Fakultas Pendidikan dan Vokasi");
  assert.equal(getFacultyFullName("FIA"), "Fakultas Ilmu Administrasi");
  assert.equal(getFacultyFullName("Pascasarjana"), "Sekolah Pascasarjana");
});

test("catalog URL query helpers, price filter, and image optimizer check work cleanly", () => {
  const qs = buildCatalogQuery({
    q: "laptop",
    kat: "elektronik",
    fak: "FT",
    kondisi: "Bekas Seperti Baru",
    urut: "termurah",
    harga: "under200",
    simpan: true,
  });
  const parsed = parseCatalogQuery(qs);
  assert.equal(parsed.q, "laptop");
  assert.equal(parsed.kat, "elektronik");
  assert.equal(parsed.fak, "FT");
  assert.equal(parsed.kondisi, "Bekas Seperti Baru");
  assert.equal(parsed.urut, "termurah");
  assert.equal(parsed.harga, "under200");
  assert.equal(parsed.simpan, true);

  const legacy = parseCatalogQuery("?fak=Kehutanan&kat=invalid&harga=bad");
  assert.equal(legacy.fak, "Fahutsains");
  assert.equal(legacy.kat, undefined);
  assert.equal(legacy.harga, undefined);

  assert.equal(matchesPriceFilter(45000, "under50"), true);
  assert.equal(matchesPriceFilter(75000, "under50"), false);
  assert.equal(matchesPriceFilter(200000, "under200"), true);
  assert.equal(matchesPriceFilter(250000, "over200"), true);

  assert.equal(
    isOptimizableImageUrl(
      "https://znvlsajlesuwlcswuqzk.supabase.co/storage/v1/object/public/listing-photos/a.jpg"
    ),
    true
  );
  assert.equal(isOptimizableImageUrl("data:image/jpeg;base64,/9j/4AAQ"), false);
  assert.equal(isOptimizableImageUrl("https://evil.example/a.jpg"), false);
});

test("runMarketplaceMaintenance does not mark KTM deleted when Storage removal fails", async () => {
  let updatedDeletedAt = false;
  const mockAdminClient = {
    rpc: async () => ({ data: { expired_orders: 0, completed_orders: 0 }, error: null }),
    from: (table) => {
      if (table === "ktm_verifications") {
        return {
          select: () => ({
            in: () => ({
              is: () => ({
                not: () => ({
                  lte: async () => ({
                    data: [
                      {
                        id: "ktm-fail-1",
                        user_id: "user-9",
                        photo_path: "user-9/ktm.jpg",
                      },
                    ],
                  }),
                }),
              }),
            }),
          }),
          update: () => ({
            in: async () => {
              updatedDeletedAt = true;
              return { error: null };
            },
          }),
        };
      }
      throw new Error(`Unexpected table: ${table}`);
    },
    storage: {
      from: () => ({
        remove: async () => ({ error: { message: "storage unavailable" } }),
      }),
    },
  };

  await assert.rejects(() => runMarketplaceMaintenance(mockAdminClient), /storage unavailable/i);
  assert.equal(updatedDeletedAt, false);
});

test("auth actions, cron route, and hardening SQL enforce security invariants", () => {
  const authActions = fs.readFileSync(
    path.join(ROOT, "src/app/masuk/actions.ts"),
    "utf8"
  );
  assert.doesNotMatch(authActions, /\.ilike\(\s*["']identifier_number["']/);
  assert.match(authActions, /profile\.deleted_at !== null \|\| profile\.is_suspended/);
  assert.match(authActions, /finalizeDeletedAccountAction/);

  const cronRoute = fs.readFileSync(
    path.join(ROOT, "src/app/api/cron/maintenance/route.ts"),
    "utf8"
  );
  assert.match(cronRoute, /timingSafeEqual/);

  const hardeningSql = fs.readFileSync(
    path.join(ROOT, "supabase/migrations/20261214000001_audit_security_hardening.sql"),
    "utf8"
  );
  assert.match(hardeningSql, /p_quantity > 50/);
  assert.match(hardeningSql, /Asia\/Jakarta/);
  assert.match(hardeningSql, /position\(expected_prefix in clean_photo\)/);
  assert.match(hardeningSql, /get_my_orders_counterparty_wa/);
});

test("PWA mobile manifest and icon files define complete installability metadata", async () => {
  const { default: manifest } = await import("../src/app/manifest.ts");
  const data = manifest();

  assert.equal(data.id, "/");
  assert.equal(data.scope, "/");
  assert.equal(data.start_url, "/");
  assert.equal(data.display, "standalone");
  assert.equal(data.orientation, "any");
  assert.equal(data.background_color, "#F0FDF4");
  assert.equal(data.theme_color, "#15803D");

  const icons = data.icons ?? [];
  assert.ok(icons.some((i) => i.src === "/icon/192" && i.sizes === "192x192" && i.purpose === "any"));
  assert.ok(icons.some((i) => i.src === "/icon/512" && i.sizes === "512x512" && i.purpose === "any"));
  assert.ok(icons.some((i) => i.src === "/icon/maskable-512" && i.sizes === "512x512" && i.purpose === "maskable"));

  const shortcutUrls = (data.shortcuts ?? []).map((s) => s.url);
  assert.deepEqual(shortcutUrls, ["/jual", "/pesanan", "/?kat=umkm#katalog"]);

  assert.ok(fs.existsSync(path.join(ROOT, "src/app/apple-icon.tsx")));
  const iconSource = fs.readFileSync(path.join(ROOT, "src/app/icon.tsx"), "utf8");
  assert.match(iconSource, /generateImageMetadata/);
  assert.match(iconSource, /maskable-512/);

  const layoutSource = fs.readFileSync(path.join(ROOT, "src/app/layout.tsx"), "utf8");
  assert.match(layoutSource, /appleWebApp/);
  assert.match(layoutSource, /themeColor/);
});

test("FilePickerField is the sole file input component with accessible focus styling across forms", () => {
  const pickerSource = fs.readFileSync(
    path.join(ROOT, "src/components/FilePickerField.tsx"),
    "utf8"
  );
  assert.match(pickerSource, /type="file"/);
  assert.match(pickerSource, /className="sr-only"/);
  assert.match(pickerSource, /aria-labelledby/);
  assert.match(pickerSource, /file-picker-shell/);

  const jualSource = fs.readFileSync(path.join(ROOT, "src/app/jual/page.tsx"), "utf8");
  const profilSource = fs.readFileSync(path.join(ROOT, "src/app/profil/page.tsx"), "utf8");
  assert.doesNotMatch(jualSource, /type="file"/);
  assert.doesNotMatch(profilSource, /type="file"/);
  assert.match(jualSource, /<FilePickerField[\s\S]*id="upload-foto-listing"/);
  assert.match(profilSource, /<FilePickerField[\s\S]*id="foto-ktm"/);
  assert.match(profilSource, /<FilePickerField[\s\S]*id="edit-foto-listing"/);

  const cssSource = fs.readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
  assert.match(cssSource, /\.file-picker-shell:has\(input:focus-visible\)/);
  assert.match(cssSource, /html\.dark[\s\S]*\.file-picker-shell:has\(input:focus-visible\)/);
});

test("ConfirmDialog follows native modal dialog semantics and guards logout, order, and admin actions", () => {
  const confirmSource = fs.readFileSync(
    path.join(ROOT, "src/components/ConfirmDialog.tsx"),
    "utf8"
  );
  assert.match(confirmSource, /<ModalDialog/);
  assert.match(confirmSource, /describedById=/);
  assert.match(confirmSource, /preventDismiss=\{busy\}/);
  assert.match(confirmSource, /<h1[\s\S]*id=\{titleId\}/);
  assert.match(confirmSource, /cancelBtnRef\.current\?\.focus\(\)/);
  assert.doesNotMatch(confirmSource, /role="dialog"|aria-modal/);

  for (const relPath of [
    "src/components/SiteChrome.tsx",
    "src/components/AuthSplitShell.tsx",
    "src/app/profil/page.tsx",
    "src/app/pesanan/page.tsx",
    "src/app/admin/page.tsx",
  ]) {
    const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
    assert.match(src, /<ConfirmDialog/, `${relPath} should render ConfirmDialog`);
    assert.doesNotMatch(
      src,
      /onClick=\{\(\) => void signOutAccount\(\)\}/,
      `${relPath} must not call signOutAccount directly without confirmation`
    );
  }
});

test("ListingDetailClient orders H1 before reviews, exposes photo lightbox, and SiteChrome provides fixed back-to-top", () => {
  const detailSrc = fs.readFileSync(
    path.join(ROOT, "src/components/ListingDetailClient.tsx"),
    "utf8"
  );
  const h1Index = detailSrc.indexOf("<h1 className=");
  const reviewsIndex = detailSrc.indexOf("Ulasan Pembeli");
  assert.ok(h1Index > 0 && reviewsIndex > h1Index, "Listing H1 must precede Buyer Reviews in DOM");
  assert.match(detailSrc, /id="dialog-zoom-foto"/);
  assert.match(detailSrc, /applyQuickTime/);

  const chromeSrc = fs.readFileSync(
    path.join(ROOT, "src/components/SiteChrome.tsx"),
    "utf8"
  );
  assert.match(chromeSrc, /id="btn-floating-top"/);
  assert.match(chromeSrc, /subscribeBackToTop/);

  const cssSrc = fs.readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
  assert.match(cssSrc, /\.icon-tip:not\(\.absolute\):not\(\.fixed\)/);
});
