"use client";

import { AlertCircle, Bookmark, SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ModalDialog, ProductIllustration } from "@/components/CartoonVisuals";
import { HeroCodIllustration } from "@/components/HeroCodIllustration";
import { useMarketplace } from "@/components/MarketplaceProvider";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import {
  CATEGORIES,
  CONDITIONS,
  EN_CATEGORY_LABELS,
  EN_CONDITION_LABELS,
  EN_KTM_STATUS_LABELS,
  FACULTIES,
  buildCatalogQuery,
  formatRupiah,
  getDisplayLabel,
  getFacultyFullName,
  isOptimizableImageUrl,
  matchesPriceFilter,
  normalizeFacultyCode,
  parseCatalogQuery,
  type CategoryId,
  type ItemCondition,
  type PriceRangeFilter,
  type ProductItem,
  type SortOption,
} from "@/lib/preview-data";

function ListingCard({
  item,
  isSaved,
  compact = false,
  locale = "id",
  onToggleSave,
  onOrderCod,
}: {
  item: ProductItem;
  isSaved: boolean;
  compact?: boolean;
  locale?: "id" | "en";
  onToggleSave: (id: string) => void;
  onOrderCod: (product: ProductItem) => void;
}) {
  const isEn = locale === "en";
  const isSoldOut = !item.alwaysAvailable && item.stock <= 0;
  const meaningfulBadge = isSoldOut
    ? { label: isEn ? "Sold Out" : "Habis", tone: "bg-[#FEF2F2] text-[#991B1B]" }
    : item.isUmkm
      ? { label: "UMKM", tone: "bg-[#FACC15] text-[#111827]" }
      : item.price === 0
        ? { label: isEn ? "Free Rp0" : "Gratis Rp0", tone: "bg-[#DCFCE7] text-[#14532D]" }
        : null;

  if (compact) {
    return (
      <article className="flex w-[min(85%,320px)] shrink-0 snap-start items-center gap-3 rounded-2xl border-2 border-[#111827] bg-white p-3 transition-all hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#111827] md:w-auto md:max-w-none">
        <Link
          href={`/listing/${item.id}`}
          className={`flex h-22 w-22 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#111827] ${
            item.uploadedImages && item.uploadedImages[0] ? "p-0" : "p-2"
          } ${item.cardBg}`}
          aria-label={isEn ? `View details for ${item.title}` : `Lihat detail ${item.title}`}
        >
          {item.uploadedImages && item.uploadedImages[0] ? (
            <Image
              unoptimized={!isOptimizableImageUrl(item.uploadedImages[0])}
              src={item.uploadedImages[0]}
              alt={isEn ? `Photo of ${item.title}` : `Foto ${item.title}`}
              width={96}
              height={96}
              sizes="88px"
              className="h-full w-full object-cover"
            />
          ) : (
            <ProductIllustration type={item.illustration} className="h-14 w-16" />
          )}
        </Link>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-extrabold text-[#15803D]">
              {formatRupiah(item.price, locale)}
            </span>
            <span className="text-[11px] font-bold text-[#475569]">
              {item.alwaysAvailable
                ? isEn
                  ? "Available"
                  : "Tersedia"
                : isEn
                  ? `Stock ${item.stock}`
                  : `Stok ${item.stock}`}
            </span>
          </div>
          <h3 className="truncate text-sm font-extrabold text-[#111827]">
            <Link href={`/listing/${item.id}`} className="hover:underline">
              {item.title}
            </Link>
          </h3>
          <p className="truncate text-xs font-medium text-[#475569]">
            {item.sellerName}
          </p>
          <div className="pt-0.5">
            <button
              type="button"
              disabled={isSoldOut}
              onClick={() => onOrderCod(item)}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#111827] bg-[#15803D] px-3.5 text-xs font-bold text-white hover:bg-[#166534] disabled:bg-[#E2E8F0] disabled:text-[#334155] sm:w-auto"
            >
              {isSoldOut
                ? isEn
                  ? "Sold Out"
                  : "Habis"
                : isEn
                  ? "Order COD"
                  : "Pesan COD"}
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="listing-card-shell flex flex-col justify-between rounded-xl border-2 border-[#111827] bg-white transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111827] active:scale-[0.995] sm:rounded-2xl">
      <div>
        <div
          className={`relative flex h-32 items-center justify-center overflow-hidden rounded-t-[10px] border-b-2 border-[#111827] sm:h-36 sm:rounded-t-[14px] xl:h-40 ${
            item.uploadedImages && item.uploadedImages[0] ? "p-0" : "p-2.5 sm:p-3"
          } ${item.cardBg}`}
        >
          {meaningfulBadge && (
            <span
              className={`absolute top-1.5 left-1.5 z-10 rounded-md border border-[#111827] px-1.5 py-0.5 text-[10px] font-extrabold shadow-sm sm:top-2.5 sm:left-2.5 sm:px-2 sm:text-[11px] ${meaningfulBadge.tone}`}
            >
              {meaningfulBadge.label}
            </span>
          )}

          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? isEn
                  ? `Remove ${item.title} from saved`
                  : `Hapus ${item.title} dari daftar tersimpan`
                : isEn
                  ? `Save ${item.title}`
                  : `Simpan ${item.title}`
            }
            data-tooltip={
              isSaved
                ? isEn
                  ? "Remove bookmark"
                  : "Hapus simpanan"
                : isEn
                  ? "Save listing"
                  : "Simpan listing"
            }
            data-tip-pos="bottom"
            data-tip-align="end"
            className={`icon-tip absolute top-1.5 right-1.5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] shadow-sm transition-transform active:scale-95 sm:top-2 sm:right-2 ${
              isSaved
                ? "bg-[#FACC15] text-[#111827]"
                : "bg-white/95 text-[#111827] hover:bg-[#FEF9C3]"
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              className="h-4.5 w-4.5"
              fill={isSaved ? "#111827" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M5 3h10a1 1 0 0 1 1 1v13l-6-3.5L4 17V4a1 1 0 0 1 1-1z" />
            </svg>
          </button>

          <div className="flex h-full w-full items-center justify-center">
            {item.uploadedImages && item.uploadedImages[0] ? (
              <Image
                unoptimized={!isOptimizableImageUrl(item.uploadedImages[0])}
                src={item.uploadedImages[0]}
                alt={isEn ? `Photo of ${item.title}` : `Foto ${item.title}`}
                width={360}
                height={240}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="card-zoom-img h-full w-full object-cover"
              />
            ) : (
              <ProductIllustration type={item.illustration} className="h-20 w-28 sm:h-24 sm:w-32" />
            )}
          </div>
        </div>

        <div className="listing-card-body space-y-1 sm:space-y-1.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-1.5 gap-y-0.5">
            <span className="text-sm font-extrabold text-[#15803D] sm:text-base">
              {formatRupiah(item.price, locale)}
            </span>
            <span
              className={`text-[11px] font-bold sm:text-xs ${
                isSoldOut ? "text-[#991B1B]" : "text-[#475569]"
              }`}
            >
              {item.alwaysAvailable
                ? isEn
                  ? "Available"
                  : "Tersedia"
                : isSoldOut
                  ? isEn
                    ? "Sold Out"
                    : "Habis"
                  : isEn
                    ? `${item.stock} left`
                    : `Sisa ${item.stock}`}
            </span>
          </div>

          <h3 className="line-clamp-2 text-[13px] font-extrabold leading-snug text-[#111827] sm:text-sm">
            <Link href={`/listing/${item.id}`} className="card-link hover:underline">
              {item.title}
            </Link>
          </h3>

          <p className="listing-card-meta truncate font-medium text-[#475569]">
            {isEn ? EN_CONDITION_LABELS[item.condition] : item.condition} •{" "}
            {normalizeFacultyCode(item.faculty)}
          </p>

          <p className="listing-card-meta truncate font-semibold text-[#14532D]">
            {item.sellerName}
          </p>
        </div>
      </div>

      <div className="listing-card-body flex pt-0">
        <button
          type="button"
          disabled={isSoldOut}
          onClick={() => onOrderCod(item)}
          className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-full border-2 border-[#111827] px-3 text-xs font-bold sm:px-4 sm:text-sm ${
            isSoldOut
              ? "border-[#111827]/35 bg-[#E2E8F0] text-[#334155]"
              : "bg-[#15803D] text-white hover:bg-[#166534] active:translate-x-[1px] active:translate-y-[1px]"
          }`}
        >
          {isSoldOut
            ? isEn
              ? "Out of Stock"
              : "Stok Habis"
            : isEn
              ? "Order COD"
              : "Pesan COD"}
        </button>
      </div>
    </article>
  );
}

export default function Home() {
  const {
    supabaseReady,
    catalogError,
    refreshSupabaseData,
    products,
    savedIds,
    toggleSave,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    selectedFaculty,
    setSelectedFaculty,
    onlySaved,
    setOnlySaved,
    codSpots,
    createOrder,
    profile,
    locale,
  } = useMarketplace();
  const isEn = locale === "en";

  const CATALOG_PAGE_SIZE = 20;
  const [selectedCondition, setSelectedCondition] = useState<"semua" | ItemCondition>("semua");
  const [priceFilter, setPriceFilter] = useState<PriceRangeFilter>("semua");
  const [sortBy, setSortBy] = useState<SortOption>("terbaru");
  const [visibleCount, setVisibleCount] = useState(CATALOG_PAGE_SIZE);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [urlHydrated, setUrlHydrated] = useState(false);
  const stickyCatRef = useRef<HTMLDivElement>(null);
  const katalogGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncFromUrl = () => {
      const parsed = parseCatalogQuery(window.location.search);
      if (parsed.q !== undefined) setSearchQuery(parsed.q);
      if (parsed.kat !== undefined) setActiveCategory(parsed.kat);
      if (parsed.fak !== undefined) setSelectedFaculty(parsed.fak);
      if (parsed.kondisi !== undefined) setSelectedCondition(parsed.kondisi);
      if (parsed.urut !== undefined) setSortBy(parsed.urut);
      if (parsed.harga !== undefined) setPriceFilter(parsed.harga);
      if (parsed.simpan !== undefined) setOnlySaved(parsed.simpan);
      setUrlHydrated(true);
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [setActiveCategory, setOnlySaved, setSearchQuery, setSelectedFaculty]);

  useEffect(() => {
    if (!urlHydrated) return;
    const nextSearch = buildCatalogQuery({
      q: searchQuery,
      kat: activeCategory,
      fak: selectedFaculty,
      kondisi: selectedCondition,
      urut: sortBy,
      harga: priceFilter,
      simpan: onlySaved,
    });
    if (window.location.search !== nextSearch) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${nextSearch}${window.location.hash}`
      );
    }
  }, [
    urlHydrated,
    searchQuery,
    activeCategory,
    selectedFaculty,
    selectedCondition,
    sortBy,
    priceFilter,
    onlySaved,
  ]);

  useEffect(() => {
    const el = stickyCatRef.current;
    if (!el || typeof CSS === "undefined" || CSS.supports("container-type", "scroll-state")) {
      return;
    }

    const setupObserver = () => {
      const topOffset = parseFloat(getComputedStyle(el).top) || 0;
      const obs = new IntersectionObserver(
        ([entry]) => {
          const isStuck = entry.intersectionRatio < 1 && entry.boundingClientRect.top <= topOffset + 2;
          el.dataset.stuck = isStuck ? "true" : "false";
        },
        {
          threshold: [1],
          rootMargin: `-${topOffset + 1}px 0px 0px 0px`,
        }
      );
      obs.observe(el);
      return obs;
    };

    let obs = setupObserver();
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      obs.disconnect();
      obs = setupObserver();
    };
    mq.addEventListener("change", onChange);
    return () => {
      obs.disconnect();
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const [codProduct, setCodProduct] = useState<ProductItem | null>(null);
  const [codSpotChoice, setCodSpotChoice] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [proposedTime, setProposedTime] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [codTouched, setCodTouched] = useState(false);
  const [codError, setCodError] = useState("");
  const [codSuccessCode, setCodSuccessCode] = useState("");

  const activeDrawerFilterCount =
    (selectedFaculty !== "semua" ? 1 : 0) +
    (selectedCondition !== "semua" ? 1 : 0) +
    (priceFilter !== "semua" ? 1 : 0) +
    (onlySaved ? 1 : 0);

  const activeSpots = codSpots.filter((s) => s.active);
  const visibleProducts = products.filter((p) => !p.hidden);
  const isCatalogLoading =
    isSupabaseConfigured() && !supabaseReady && visibleProducts.length === 0;
  const umkmSpotlight = visibleProducts.filter((p) => p.isUmkm).slice(0, 3);

  const openCodModal = (product: ProductItem) => {
    setCodProduct(product);
    const defaultSpot =
      product.codSpots.find((spotName) => activeSpots.some((a) => a.name === spotName)) ??
      activeSpots[0]?.name ??
      "";
    setCodSpotChoice(defaultSpot);
    setQuantity(1);
    setProposedTime("");
    setOrderNote("");
    setCodTouched(false);
    setCodError("");
    setCodSuccessCode("");
  };

  const applyQuickTime = (offsetDays: number, hourText: string) => {
    const base = new Date();
    base.setDate(base.getDate() + offsetDays);
    const yyyy = base.getFullYear();
    const mm = String(base.getMonth() + 1).padStart(2, "0");
    const dd = String(base.getDate()).padStart(2, "0");
    setProposedTime(`${yyyy}-${mm}-${dd}T${hourText}`);
    setCodError("");
  };

  const handleCodSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codProduct) return;
    setCodTouched(true);

    if (!codSpotChoice || !proposedTime.trim()) {
      setCodError(
        isEn
          ? "Pick 1 campus COD spot and fill in a proposed meetup date and time."
          : "Pilih 1 titik COD kampus dan isi usulan hari serta jam ketemuan."
      );
      return;
    }
    if (quantity < 1 || (!codProduct.alwaysAvailable && quantity > codProduct.stock)) {
      setCodError(
        isEn
          ? `Order quantity must be between 1 and ${codProduct.stock}.`
          : `Jumlah pesanan harus antara 1 sampai ${codProduct.stock}.`
      );
      return;
    }

    const formattedTime = proposedTime.includes("T")
      ? proposedTime.replace("T", " ") + " WIB"
      : proposedTime;

    const result = await createOrder({
      product: codProduct,
      quantity,
      codSpot: codSpotChoice,
      proposedTime: formattedTime,
      note: orderNote,
    });

    if (!result.ok) {
      setCodError(
        result.error ??
          (isEn ? "Failed to send COD order request." : "Gagal mengirim permintaan COD.")
      );
      return;
    }

    setCodError("");
    setCodSuccessCode(result.order?.code ?? "UM-BARU");
  };

  const handleCategoryChange = (catId: CategoryId) => {
    setActiveCategory(catId);
    setOnlySaved(false);
    setVisibleCount(CATALOG_PAGE_SIZE);
    if (stickyCatRef.current && katalogGridRef.current) {
      const stickyRect = stickyCatRef.current.getBoundingClientRect();
      const gridRect = katalogGridRef.current.getBoundingClientRect();
      if (gridRect.top < stickyRect.bottom + 12) {
        window.scrollBy({
          top: gridRect.top - stickyRect.bottom - 16,
          behavior: "smooth",
        });
      }
    }
  };

  const selectCategoryAndScroll = (category: CategoryId) => {
    setActiveCategory(category);
    setOnlySaved(false);
    setVisibleCount(CATALOG_PAGE_SIZE);
    document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("semua");
    setSelectedFaculty("semua");
    setSelectedCondition("semua");
    setPriceFilter("semua");
    setSortBy("terbaru");
    setOnlySaved(false);
    setVisibleCount(CATALOG_PAGE_SIZE);
  };

  const filteredProducts = visibleProducts
    .filter((item) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === "" ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.faculty.toLowerCase().includes(q) ||
        getFacultyFullName(item.faculty).toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.codSpots.some((s) => s.toLowerCase().includes(q));

      const matchesCategory =
        activeCategory === "semua"
          ? true
          : activeCategory === "umkm"
            ? Boolean(item.isUmkm)
            : activeCategory === "gratis"
              ? item.price === 0
              : item.category === activeCategory;

      const matchesFaculty =
        selectedFaculty === "semua" ||
        normalizeFacultyCode(item.faculty) === selectedFaculty;

      const matchesCondition =
        selectedCondition === "semua" || item.condition === selectedCondition;

      const matchesPrice = matchesPriceFilter(item.price, priceFilter);

      const matchesSaved = !onlySaved || savedIds.includes(item.id);
      return (
        matchesSearch &&
        matchesCategory &&
        matchesFaculty &&
        matchesCondition &&
        matchesPrice &&
        matchesSaved
      );
    })
    .sort((a, b) => {
      if (sortBy === "termurah") return a.price - b.price;
      if (sortBy === "termahal") return b.price - a.price;
      return b.createdAt.localeCompare(a.createdAt);
    });

  const hasActiveFilters =
    activeCategory !== "semua" ||
    selectedFaculty !== "semua" ||
    selectedCondition !== "semua" ||
    priceFilter !== "semua" ||
    searchQuery.trim() !== "" ||
    onlySaved;

  return (
    <main
      id="konten-utama"
      className="mx-auto max-w-[1440px] space-y-6 px-3.5 py-4 sm:space-y-12 sm:px-6 sm:py-6 lg:px-10 lg:py-8"
    >
      {/* SECTION 1: HERO FOKUS & LAPANG (Skala ringkas di mobile agar etalase segera terlihat) */}
      <section
        aria-labelledby="judul-hero"
        className="rounded-2xl border-2 border-[#111827] bg-[#F0FDF4] p-4 shadow-[3px_3px_0px_#111827] sm:rounded-3xl sm:p-8 sm:shadow-[4px_4px_0px_#111827] lg:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="space-y-3 sm:space-y-4 md:col-span-7">
            <h1
              id="judul-hero"
              className="text-[clamp(1.35rem,5.4vw,2.85rem)] font-extrabold leading-[1.15] tracking-tight text-[#111827]"
            >
              {isEn ? "Unilak Campus Market," : "Pasar Kampus Unilak,"}{" "}
              <span className="text-[#15803D]">
                {isEn ? "Save More & 0% Admin Fee" : "Hemat & 0% Biaya Admin"}
              </span>
            </h1>
            <p className="max-w-xl text-[13px] font-medium leading-snug text-[#334155] sm:text-base sm:leading-relaxed">
              {isEn
                ? "Buy and sell textbooks, dorm essentials, and student MSME products at Universitas Lancang Kuning. Meet directly at campus COD spots with zero platform fees."
                : "Jual-beli buku kuliah, barang kos, dan produk UMKM mahasiswa Universitas Lancang Kuning. Ketemuan langsung di titik COD kampus tanpa biaya platform."}
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-0.5 sm:flex sm:flex-wrap sm:gap-3 sm:pt-1">
              <a
                href="#katalog"
                className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-3 py-2 text-center text-xs font-bold text-white shadow-[2px_2px_0px_#111827] hover:bg-[#166534] active:translate-x-[1px] active:translate-y-[1px] sm:px-6 sm:text-sm"
              >
                {isEn ? "Browse Catalog" : "Jelajahi Katalog"}
              </a>
              <Link
                href="/jual"
                className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] bg-[#FACC15] px-3 py-2 text-center text-xs font-extrabold text-[#111827] shadow-[2px_2px_0px_#111827] hover:bg-[#FDE047] active:translate-x-[1px] active:translate-y-[1px] sm:px-6 sm:text-sm"
              >
                {isEn ? "+ Post Listing" : "+ Pasang Listing"}
              </Link>
            </div>

            <p className="text-[11px] font-bold text-[#14532D] sm:text-xs">
              {isEn
                ? "Verified Student ID Only • Unilak Campus COD • Zero Commission"
                : "Khusus KTM Terverifikasi • COD Area Kampus Unilak • Tanpa Biaya Komisi"}
            </p>
          </div>

          <div className="hidden justify-center md:flex md:col-span-5">
            <HeroCodIllustration />
          </div>
        </div>
      </section>

      {/* SECTION 2 (UI-03, FR-15): STRIP ETALASE UMKM GRATIS RINGKAS */}
      <section id="etalase-umkm" aria-labelledby="judul-etalase-umkm" className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="judul-etalase-umkm"
            className="text-lg font-extrabold tracking-tight text-[#111827] sm:text-2xl"
          >
            {isEn ? "Student Crafts & UMKM" : "Karya & Jajanan UMKM"}
          </h2>

          <button
            type="button"
            onClick={() => selectCategoryAndScroll("umkm")}
            className="inline-flex min-h-11 shrink-0 items-center rounded-xl px-2 text-xs font-bold text-[#15803D] hover:underline sm:text-sm"
          >
            {isEn ? "See all" : "Lihat semua"}
          </button>
        </div>

        <div className="category-scroll-strip -mx-3.5 flex snap-x gap-3 overflow-x-auto px-3.5 pb-1.5 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {isCatalogLoading
            ? Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={`umkm-skel-${idx}`}
                  aria-hidden="true"
                  className="flex w-[min(82%,320px)] shrink-0 items-center gap-3 rounded-2xl border-2 border-[#111827]/30 bg-white p-3 md:w-auto"
                >
                  <div className="h-20 w-20 shrink-0 animate-pulse rounded-xl bg-[#DCFCE7]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-20 animate-pulse rounded bg-[#E2E8F0]" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-[#E2E8F0]" />
                    <div className="h-8 w-24 animate-pulse rounded-full bg-[#F1F5F9]" />
                  </div>
                </div>
              ))
            : umkmSpotlight.map((item) => (
                <ListingCard
                  key={`spotlight-${item.id}`}
                  item={item}
                  compact
                  locale={locale}
                  isSaved={savedIds.includes(item.id)}
                  onToggleSave={toggleSave}
                  onOrderCod={openCodModal}
                />
              ))}
        </div>
      </section>

      {/* SECTION 3: KATALOG UTAMA + KATEGORI LENGKET + FILTER TERSTRUKTUR */}
      <section
        id="katalog"
        aria-labelledby="judul-katalog"
        className="katalog-sticky-scope space-y-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#111827]/15 pb-3">
          <div>
            <h2
              id="judul-katalog"
              className="text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl"
            >
              {isEn ? "Campus Catalog" : "Katalog Kampus"}
            </h2>
            <p className="text-xs font-semibold text-[#475569] sm:text-sm">
              {isCatalogLoading
                ? isEn
                  ? "Loading Unilak campus catalog..."
                  : "Memuat katalog kampus Unilak..."
                : isEn
                  ? `Showing ${filteredProducts.length} student items & services`
                  : `Menampilkan ${filteredProducts.length} barang & jasa mahasiswa${isSupabaseConfigured() ? "" : " (Data pratinjau)"}`}
            </p>
          </div>
        </div>

        {/* Baris Pill Kategori Lengket Saat Scroll */}
        <div
          ref={stickyCatRef}
          className="category-sticky-bar -mx-3.5 sm:-mx-6 lg:-mx-10"
        >
          <div className="category-sticky-inner px-3.5 py-2 sm:px-6 lg:px-10">
            <div
              role="toolbar"
              aria-label={isEn ? "Catalog category filter" : "Filter kategori katalog"}
              className="category-scroll-strip flex flex-nowrap items-center gap-2 pb-0.5"
            >
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id && !onlySaved;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition-colors active:translate-x-[1px] active:translate-y-[1px] xl:px-3.5 xl:text-[13px] ${
                      isSelected
                        ? "border-2 border-[#111827] bg-[#15803D] text-white"
                        : "border border-[#111827]/35 bg-white text-[#111827] hover:border-[#111827] hover:bg-[#F0FDF4]"
                    }`}
                  >
                    {isEn ? EN_CATEGORY_LABELS[cat.id] : cat.label}
                  </button>
                );
              })}
            </div>
            {hasActiveFilters && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#14532D]">
                <span className="mr-1 text-[#334155]">
                  {isEn
                    ? `${filteredProducts.length} results:`
                    : `${filteredProducts.length} hasil:`}
                </span>
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label={
                      isEn
                        ? `Remove search "${searchQuery.trim()}"`
                        : `Hapus pencarian "${searchQuery.trim()}"`
                    }
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#111827]/40 bg-[#F0FDF4] px-2.5 text-xs font-bold text-[#111827] hover:bg-[#DCFCE7]"
                  >
                    <span className="max-w-[140px] truncate">&ldquo;{searchQuery.trim()}&rdquo;</span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
                {activeCategory !== "semua" && (
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("semua")}
                    aria-label={isEn ? "Remove category filter" : "Hapus filter kategori"}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#111827]/40 bg-[#F0FDF4] px-2.5 text-xs font-bold text-[#111827] hover:bg-[#DCFCE7]"
                  >
                    <span>
                      {isEn
                        ? EN_CATEGORY_LABELS[activeCategory]
                        : CATEGORIES.find((c) => c.id === activeCategory)?.label ?? activeCategory}
                    </span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
                {selectedFaculty !== "semua" && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFaculty("semua");
                      setVisibleCount(CATALOG_PAGE_SIZE);
                    }}
                    aria-label={isEn ? "Remove faculty filter" : "Hapus filter fakultas"}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#111827]/40 bg-[#F0FDF4] px-2.5 text-xs font-bold text-[#111827] hover:bg-[#DCFCE7]"
                  >
                    <span>{selectedFaculty}</span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
                {selectedCondition !== "semua" && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCondition("semua");
                      setVisibleCount(CATALOG_PAGE_SIZE);
                    }}
                    aria-label={isEn ? "Remove condition filter" : "Hapus filter kondisi"}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#111827]/40 bg-[#F0FDF4] px-2.5 text-xs font-bold text-[#111827] hover:bg-[#DCFCE7]"
                  >
                    <span>
                      {isEn ? EN_CONDITION_LABELS[selectedCondition] : selectedCondition}
                    </span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
                {priceFilter !== "semua" && (
                  <button
                    type="button"
                    onClick={() => {
                      setPriceFilter("semua");
                      setVisibleCount(CATALOG_PAGE_SIZE);
                    }}
                    aria-label={isEn ? "Remove price filter" : "Hapus filter harga"}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#111827]/40 bg-[#F0FDF4] px-2.5 text-xs font-bold text-[#111827] hover:bg-[#DCFCE7]"
                  >
                    <span>
                      {priceFilter === "under50"
                        ? "≤ Rp 50 rb"
                        : priceFilter === "under200"
                          ? "≤ Rp 200 rb"
                          : "> Rp 200 rb"}
                    </span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
                {onlySaved && (
                  <button
                    type="button"
                    onClick={() => {
                      setOnlySaved(false);
                      setVisibleCount(CATALOG_PAGE_SIZE);
                    }}
                    aria-label={isEn ? "Remove saved filter" : "Hapus filter simpanan"}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#111827]/40 bg-[#FEF9C3] px-2.5 text-xs font-bold text-[#111827] hover:bg-[#FACC15]"
                  >
                    <span>{isEn ? "Saved only" : "Disimpan"}</span>
                    <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-auto inline-flex min-h-9 items-center rounded-lg border border-[#111827]/40 bg-white px-2.5 text-xs font-extrabold text-[#991B1B] hover:bg-[#FEF2F2]"
                >
                  {isEn ? "Reset all" : "Reset"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Filter Fakultas, Kondisi, Urutkan & Disimpan (sebaris bersih) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 sm:hidden">
            <div className="flex-1">
              <label htmlFor="sort-mobile" className="sr-only">
                {isEn ? "Sort catalog" : "Urutkan katalog"}
              </label>
              <select
                id="sort-mobile"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                className="min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-semibold text-[#111827]"
              >
                <option value="terbaru">{isEn ? "Sort: Newest" : "Urutkan: Terbaru"}</option>
                <option value="termurah">{isEn ? "Lowest Price" : "Harga Terendah"}</option>
                <option value="termahal">{isEn ? "Highest Price" : "Harga Tertinggi"}</option>
              </select>
            </div>
            <button
              id="btn-mobile-filter-drawer"
              type="button"
              onClick={() => setShowAdvancedFilters(true)}
              aria-expanded={showAdvancedFilters}
              aria-controls="drawer-filter-katalog"
              aria-label={
                activeDrawerFilterCount > 0
                  ? isEn
                    ? `Open catalog filters (${activeDrawerFilterCount} active)`
                    : `Buka filter katalog (${activeDrawerFilterCount} aktif)`
                  : isEn
                    ? "Open catalog filters"
                    : "Buka filter katalog"
              }
              data-tooltip={isEn ? "Filter Catalog" : "Filter Katalog"}
              data-tip-align="end"
              className={`icon-tip relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] transition-colors active:scale-95 ${
                activeDrawerFilterCount > 0
                  ? "bg-[#DCFCE7] text-[#14532D]"
                  : "bg-[#F8FAFC] text-[#111827] hover:bg-[#F0FDF4]"
              }`}
            >
              <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
              {activeDrawerFilterCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FACC15] px-1 text-[10px] font-extrabold text-[#111827] ring-2 ring-[#111827]"
                >
                  {activeDrawerFilterCount}
                </span>
              )}
            </button>
          </div>

          <div
            id="panel-filter-lanjut"
            className="hidden grid-cols-1 gap-3 sm:grid sm:grid-cols-2 sm:items-end lg:grid-cols-5"
          >
            <div>
              <label
                htmlFor="filter-fakultas"
                className="block text-xs font-bold text-[#334155]"
              >
                {isEn ? "Faculty" : "Fakultas"}
              </label>
              <select
                id="filter-fakultas"
                value={selectedFaculty}
                onChange={(e) => {
                  setSelectedFaculty(e.target.value);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-semibold text-[#111827] sm:text-sm"
              >
                <option value="semua">{isEn ? "All Faculties" : "Semua Fakultas"}</option>
                {FACULTIES.map((fac) => (
                  <option key={fac} value={fac}>
                    {getFacultyFullName(fac)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-kondisi"
                className="block text-xs font-bold text-[#334155]"
              >
                {isEn ? "Condition" : "Kondisi Barang"}
              </label>
              <select
                id="filter-kondisi"
                value={selectedCondition}
                onChange={(e) => {
                  setSelectedCondition(e.target.value as "semua" | ItemCondition);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-semibold text-[#111827] sm:text-sm"
              >
                <option value="semua">{isEn ? "All Conditions" : "Semua Kondisi"}</option>
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {isEn ? EN_CONDITION_LABELS[cond] : cond}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-harga"
                className="block text-xs font-bold text-[#334155]"
              >
                {isEn ? "Price Range" : "Rentang Harga"}
              </label>
              <select
                id="filter-harga"
                value={priceFilter}
                onChange={(e) => {
                  setPriceFilter(e.target.value as PriceRangeFilter);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-semibold text-[#111827] sm:text-sm"
              >
                <option value="semua">{isEn ? "All Prices" : "Semua Harga"}</option>
                <option value="under50">{isEn ? "Up to Rp 50,000" : "≤ Rp 50.000"}</option>
                <option value="under200">{isEn ? "Up to Rp 200,000" : "≤ Rp 200.000"}</option>
                <option value="over200">{isEn ? "Above Rp 200,000" : "> Rp 200.000"}</option>
              </select>
            </div>

            <div className="hidden sm:block">
              <label
                htmlFor="filter-urutkan"
                className="block text-xs font-bold text-[#334155]"
              >
                {isEn ? "Sort By" : "Urutkan"}
              </label>
              <select
                id="filter-urutkan"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-sm font-semibold text-[#111827]"
              >
                <option value="terbaru">{isEn ? "Newest" : "Terbaru"}</option>
                <option value="termurah">{isEn ? "Lowest Price" : "Harga Terendah"}</option>
                <option value="termahal">{isEn ? "Highest Price" : "Harga Tertinggi"}</option>
              </select>
            </div>

            <div>
              <button
                type="button"
                onClick={() => {
                  setOnlySaved((prev) => !prev);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                aria-pressed={onlySaved}
                className={`inline-flex min-h-11 w-full items-center justify-center rounded-xl border-2 border-[#111827] px-3 py-2 text-xs font-bold transition-colors ${
                  onlySaved
                    ? "bg-[#FACC15] text-[#111827]"
                    : "bg-white text-[#111827] hover:bg-[#F0FDF4]"
                }`}
              >
                {onlySaved
                  ? isEn
                    ? `Saved (${savedIds.length})`
                    : `Disimpan (${savedIds.length})`
                  : isEn
                    ? `Show Saved (${savedIds.length})`
                    : `Tampilkan Disimpan (${savedIds.length})`}
              </button>
            </div>
          </div>
        </div>

        {/* Grid Produk */}
        {isCatalogLoading ? (
          <div
            aria-busy="true"
            aria-label={isEn ? "Loading catalog" : "Memuat katalog"}
            className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          >
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={`cat-skel-${idx}`}
                className="overflow-hidden rounded-xl border-2 border-[#111827]/30 bg-white sm:rounded-2xl"
              >
                <div className="h-28 animate-pulse bg-[#DCFCE7] sm:h-32 xl:h-36" />
                <div className="space-y-2 p-3">
                  <div className="h-4 w-1/2 animate-pulse rounded bg-[#E2E8F0]" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-[#E2E8F0]" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-[#F1F5F9]" />
                </div>
              </div>
            ))}
          </div>
        ) : catalogError && visibleProducts.length === 0 ? (
          <div
            role="alert"
            className="rounded-2xl border-2 border-[#991B1B] bg-[#FEF2F2] p-8 text-center"
          >
            <h3 className="text-lg font-extrabold text-[#991B1B]">
              {isEn
                ? "Could not load campus catalog"
                : "Gagal memuat katalog kampus"}
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm font-medium text-[#111827]">
              {isEn
                ? `The server connection was interrupted (${catalogError}). Check your connection and try reloading.`
                : `Koneksi ke server katalog terganggu (${catalogError}). Periksa jaringan Anda lalu coba muat ulang.`}
            </p>
            <button
              type="button"
              onClick={() => void refreshSupabaseData()}
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-6 py-2 text-sm font-bold text-white hover:bg-[#166534]"
            >
              {isEn ? "Reload Catalog" : "Muat Ulang Katalog"}
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div
            role="status"
            className="rounded-2xl border-2 border-[#111827] bg-[#F8FAFC] p-8 text-center"
          >
            <h3 className="text-lg font-extrabold text-[#111827]">
              {isEn
                ? "No listings match this filter yet"
                : "Belum ada listing yang cocok dengan filter ini"}
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm font-medium text-[#334155]">
              {isEn
                ? "Try a different keyword or change the category/faculty filter to browse Unilak student listings."
                : "Ubah kata kunci pencarian atau pilih kategori/fakultas lain untuk melihat listing mahasiswa Unilak."}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-6 py-2 text-sm font-bold text-white hover:bg-[#166534]"
            >
              {isEn ? "Show All Products" : "Tampilkan Semua Produk"}
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div
              ref={katalogGridRef}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5"
            >
              {filteredProducts.slice(0, visibleCount).map((item) => (
                <ListingCard
                  key={item.id}
                  item={item}
                  locale={locale}
                  isSaved={savedIds.includes(item.id)}
                  onToggleSave={toggleSave}
                  onOrderCod={openCodModal}
                />
              ))}
            </div>

            {filteredProducts.length > visibleCount && (
              <div className="flex flex-col items-center gap-2 pt-1">
                <p className="text-xs font-semibold text-[#475569]">
                  {isEn
                    ? `Showing ${Math.min(visibleCount, filteredProducts.length)} of ${filteredProducts.length} listings`
                    : `Menampilkan ${Math.min(visibleCount, filteredProducts.length)} dari ${filteredProducts.length} listing`}
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + CATALOG_PAGE_SIZE)}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white px-6 py-2 text-sm font-extrabold text-[#111827] hover:bg-[#DCFCE7] active:translate-x-[1px] active:translate-y-[1px]"
                >
                  {isEn
                    ? `Load More (+${Math.min(CATALOG_PAGE_SIZE, filteredProducts.length - visibleCount)})`
                    : `Muat Lebih Banyak (+${Math.min(CATALOG_PAGE_SIZE, filteredProducts.length - visibleCount)})`}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* SECTION 4: TITIK COD KAMPUS RINGKAS + PANDUAN COLLAPSIBLE */}
      <section
        id="titik-cod"
        aria-labelledby="judul-cod"
        className="space-y-4 rounded-2xl border-2 border-[#111827] bg-[#F0FDF4] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="judul-cod" className="text-lg font-extrabold text-[#111827]">
              {isEn
                ? `${activeSpots.length} Active COD Spots at Unilak Campus`
                : `${activeSpots.length} Titik COD Aktif di Kampus Unilak`}
            </h2>
            <p className="text-xs font-medium text-[#334155] sm:text-sm">
              {isEn
                ? "Direct cash COD transactions on campus with 0% admin fee."
                : "Transaksi COD tunai langsung di area kampus tanpa potongan biaya."}
            </p>
          </div>
          <Link
            href="/profil"
            className="inline-flex min-h-11 items-center rounded-xl border-2 border-[#111827] bg-white px-4 py-2 text-xs font-bold text-[#111827] hover:bg-[#FEF9C3]"
          >
            {isEn
              ? `KTM Status: ${getDisplayLabel(locale, profile.ktmStatus, EN_KTM_STATUS_LABELS)}`
              : `Status KTM: ${profile.ktmStatus}`}
          </Link>
        </div>

        <ul className="flex flex-wrap gap-2">
          {activeSpots.map((spot) => (
            <li
              key={spot.id}
              className="rounded-xl border border-[#111827]/35 bg-white px-3 py-1.5 text-xs text-[#111827]"
            >
              <span className="font-bold">{spot.name}</span>{" "}
              <span className="text-[#475569]">({spot.hours})</span>
            </li>
          ))}
        </ul>

        <details className="rounded-xl border border-[#111827]/30 bg-white p-3.5 text-xs text-[#334155]">
          <summary className="cursor-pointer font-extrabold text-[#111827]">
            {isEn
              ? "How campus COD & WhatsApp privacy work"
              : "Cara kerja COD kampus & privasi nomor WhatsApp"}
          </summary>
          <ol className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <li className="rounded-lg bg-[#F8FAFC] p-2.5">
              <span className="font-extrabold text-[#15803D]">
                {isEn ? "1. Pending" : "1. Menunggu"}
              </span>
              <p className="mt-0.5 leading-snug">
                {isEn
                  ? "Pick 1 COD spot and propose a meetup time. Expires automatically in 24 hours if unanswered."
                  : "Pilih 1 titik COD dan usulkan jam temu. Kedaluwarsa otomatis dalam 24 jam jika penjual belum menjawab."}
              </p>
            </li>
            <li className="rounded-lg bg-[#F8FAFC] p-2.5">
              <span className="font-extrabold text-[#15803D]">
                {isEn ? "2. Scheduled" : "2. Dijadwalkan"}
              </span>
              <p className="mt-0.5 leading-snug">
                {isEn
                  ? "Seller accepts the schedule. The WhatsApp contact button opens on Orders per UU PDP rules."
                  : "Penjual menyetujui jadwal. Tombol WhatsApp baru terbuka di halaman Pesanan sesuai aturan UU PDP."}
              </p>
            </li>
            <li className="rounded-lg bg-[#F8FAFC] p-2.5">
              <span className="font-extrabold text-[#15803D]">
                {isEn ? "3. Handed Over" : "3. Diserahkan"}
              </span>
              <p className="mt-0.5 leading-snug">
                {isEn
                  ? "Buyer inspects the item at the COD spot and pays cash directly with zero admin fee."
                  : "Pembeli mengecek barang langsung di titik COD dan membayar tunai tanpa biaya admin."}
              </p>
            </li>
            <li className="rounded-lg bg-[#F8FAFC] p-2.5">
              <span className="font-extrabold text-[#15803D]">
                {isEn ? "4. Completed" : "4. Selesai"}
              </span>
              <p className="mt-0.5 leading-snug">
                {isEn
                  ? "Buyer confirms completion (or auto-completes after 48h) and can leave a rating."
                  : "Pembeli konfirmasi selesai (atau otomatis 48 jam) lalu dapat memberi ulasan."}
              </p>
            </li>
          </ol>
        </details>
      </section>

      {/* DRAWER FILTER KATALOG MOBILE */}
      <ModalDialog
        id="drawer-filter-katalog"
        variant="drawer"
        open={showAdvancedFilters}
        onClose={() => setShowAdvancedFilters(false)}
        titleId="judul-drawer-filter"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 border-b border-[#111827]/15 pb-3">
            <div>
              <h2 id="judul-drawer-filter" className="text-lg font-extrabold text-[#111827]">
                {isEn ? "Catalog Filters" : "Filter Katalog"}
              </h2>
              <p className="text-xs font-semibold text-[#475569]">
                {isEn
                  ? `${filteredProducts.length} listings match`
                  : `${filteredProducts.length} listing cocok`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAdvancedFilters(false)}
              aria-label={isEn ? "Close filter drawer" : "Tutup laci filter"}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#F8FAFC] text-[#111827] hover:bg-[#E2E8F0]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3.5">
            <div>
              <label
                htmlFor="drawer-filter-fakultas"
                className="block text-xs font-extrabold text-[#111827]"
              >
                {isEn ? "Faculty" : "Fakultas"}
              </label>
              <select
                id="drawer-filter-fakultas"
                value={selectedFaculty}
                onChange={(e) => {
                  setSelectedFaculty(e.target.value);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-semibold text-[#111827]"
              >
                <option value="semua">{isEn ? "All Faculties" : "Semua Fakultas"}</option>
                {FACULTIES.map((fac) => (
                  <option key={`drawer-fac-${fac}`} value={fac}>
                    {getFacultyFullName(fac)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="drawer-filter-kondisi"
                className="block text-xs font-extrabold text-[#111827]"
              >
                {isEn ? "Condition" : "Kondisi Barang"}
              </label>
              <select
                id="drawer-filter-kondisi"
                value={selectedCondition}
                onChange={(e) => {
                  setSelectedCondition(e.target.value as "semua" | ItemCondition);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-semibold text-[#111827]"
              >
                <option value="semua">{isEn ? "All Conditions" : "Semua Kondisi"}</option>
                {CONDITIONS.map((cond) => (
                  <option key={`drawer-cond-${cond}`} value={cond}>
                    {isEn ? EN_CONDITION_LABELS[cond] : cond}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="drawer-filter-harga"
                className="block text-xs font-extrabold text-[#111827]"
              >
                {isEn ? "Price Range" : "Rentang Harga"}
              </label>
              <select
                id="drawer-filter-harga"
                value={priceFilter}
                onChange={(e) => {
                  setPriceFilter(e.target.value as PriceRangeFilter);
                  setVisibleCount(CATALOG_PAGE_SIZE);
                }}
                className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-semibold text-[#111827]"
              >
                <option value="semua">{isEn ? "All Prices" : "Semua Harga"}</option>
                <option value="under50">{isEn ? "Up to Rp 50,000" : "≤ Rp 50.000"}</option>
                <option value="under200">{isEn ? "Up to Rp 200,000" : "≤ Rp 200.000"}</option>
                <option value="over200">{isEn ? "Above Rp 200,000" : "> Rp 200.000"}</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setOnlySaved((prev) => !prev);
                setVisibleCount(CATALOG_PAGE_SIZE);
              }}
              aria-pressed={onlySaved}
              className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#111827] px-3 py-2 text-xs font-extrabold transition-colors ${
                onlySaved
                  ? "bg-[#FACC15] text-[#111827]"
                  : "bg-white text-[#111827] hover:bg-[#F0FDF4]"
              }`}
            >
              <Bookmark
                className="h-4 w-4"
                fill={onlySaved ? "currentColor" : "none"}
                aria-hidden="true"
              />
              <span>
                {onlySaved
                  ? isEn
                    ? `Only Saved Listings (${savedIds.length})`
                    : `Hanya Listing Disimpan (${savedIds.length})`
                  : isEn
                    ? `Show Saved Listings (${savedIds.length})`
                    : `Tampilkan Listing Disimpan (${savedIds.length})`}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2.5 border-t border-[#111827]/15 pt-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white px-4 text-xs font-extrabold text-[#111827] hover:bg-[#F8FAFC]"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowAdvancedFilters(false)}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-5 text-sm font-extrabold text-white shadow-[3px_3px_0px_#111827] hover:bg-[#166534]"
            >
              {isEn
                ? `Show ${filteredProducts.length} Listings`
                : `Tampilkan ${filteredProducts.length} Listing`}
            </button>
          </div>
        </div>
      </ModalDialog>

      {/* DIALOG MODAL PESAN COD CEPAT */}
      <ModalDialog
        open={Boolean(codProduct)}
        onClose={() => setCodProduct(null)}
        titleId="judul-modal-cod"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#475569]">
              {isEn ? "Propose COD Meetup" : "Ajukan Jadwal COD"}
            </span>
            <h2 id="judul-modal-cod" className="mt-0.5 text-lg font-extrabold text-[#111827]">
              {codProduct?.title ?? (isEn ? "Order Product" : "Pesan Produk")}
            </h2>
            <p className="text-sm font-bold text-[#15803D]">
              {codProduct ? formatRupiah(codProduct.price * quantity, locale) : ""}{" "}
              {isEn ? "• 0% Admin Fee" : "• 0% Biaya Admin"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCodProduct(null)}
            aria-label={isEn ? "Close COD order dialog" : "Tutup dialog pesanan COD"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#F8FAFC] text-[#111827] hover:bg-[#E2E8F0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {codSuccessCode ? (
          <div
            role="status"
            className="mt-5 space-y-4 rounded-2xl border-2 border-[#111827] bg-[#F0FDF4] p-4"
          >
            <p className="text-sm font-extrabold text-[#15803D]">
              {isEn
                ? `Order ${codSuccessCode} created (Status: Pending)`
                : `Pesanan ${codSuccessCode} dibuat (Status: Menunggu)`}
            </p>
            <p className="text-xs font-medium leading-relaxed text-[#111827]">
              {isEn ? (
                <>
                  COD request for <strong>{quantity}x</strong> at{" "}
                  <strong>{codSpotChoice}</strong> is saved to Orders. Wait for the
                  seller&apos;s approval to unlock WhatsApp contact.
                </>
              ) : (
                <>
                  Permintaan COD untuk <strong>{quantity}x</strong> item di{" "}
                  <strong>{codSpotChoice}</strong> tercatat ke daftar pesanan. Tunggu
                  konfirmasi penjual untuk membuka tombol WhatsApp.
                </>
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/pesanan"
                onClick={() => setCodProduct(null)}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-4 py-2 text-xs font-bold text-white"
              >
                {isEn ? "View in Orders" : "Lihat di Halaman Pesanan"}
              </Link>
              <button
                type="button"
                onClick={() => setCodProduct(null)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white px-4 py-2 text-xs font-bold text-[#111827]"
              >
                {isEn ? "Close" : "Tutup"}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCodSubmit} className="mt-5 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="pilih-titik-cod"
                  className="block text-xs font-extrabold text-[#111827]"
                >
                  {isEn ? "Seller's Supported COD Spot" : "Titik COD yang Didukung Penjual"}
                </label>
                <select
                  id="pilih-titik-cod"
                  name="cod_spot"
                  value={codSpotChoice}
                  onChange={(e) => setCodSpotChoice(e.target.value)}
                  className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 py-2 text-base font-semibold text-[#111827] sm:text-sm"
                >
                  {(codProduct?.codSpots ?? []).map((spot) => (
                    <option key={spot} value={spot}>
                      {spot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="jumlah-pesan-cod"
                  className="block text-xs font-extrabold text-[#111827]"
                >
                  {isEn ? "Qty" : "Jumlah"}
                </label>
                <input
                  id="jumlah-pesan-cod"
                  name="quantity"
                  type="number"
                  min={1}
                  max={codProduct?.alwaysAvailable ? 20 : codProduct?.stock ?? 1}
                  inputMode="numeric"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 py-2 text-base font-bold text-[#111827] sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="waktu-cod"
                className="block text-xs font-extrabold text-[#111827]"
              >
                {isEn ? "Proposed Date & Time" : "Usulan Hari & Jam Ketemuan"}
              </label>
              <input
                id="waktu-cod"
                name="proposed_time"
                type="datetime-local"
                value={proposedTime}
                aria-invalid={Boolean(codTouched && !proposedTime.trim())}
                onBlur={() => {
                  setCodTouched(true);
                  if (!proposedTime.trim()) {
                    setCodError(
                      isEn
                        ? "Please specify a COD meetup date and time."
                        : "Mohon tentukan hari dan jam ketemuan COD."
                    );
                  }
                }}
                onChange={(e) => {
                  setProposedTime(e.target.value);
                  setCodError("");
                }}
                className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 py-2 text-base font-medium text-[#111827] sm:text-sm"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => applyQuickTime(0, "15:00")}
                  className="min-h-11 rounded-xl border border-[#111827]/40 bg-[#F8FAFC] px-3 text-xs font-bold text-[#111827] hover:bg-[#DCFCE7]"
                >
                  {isEn ? "Today 15:00" : "Hari ini 15.00"}
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickTime(1, "10:00")}
                  className="min-h-11 rounded-xl border border-[#111827]/40 bg-[#F8FAFC] px-3 text-xs font-bold text-[#111827] hover:bg-[#DCFCE7]"
                >
                  {isEn ? "Tomorrow 10:00" : "Besok 10.00"}
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickTime(1, "13:00")}
                  className="min-h-11 rounded-xl border border-[#111827]/40 bg-[#F8FAFC] px-3 text-xs font-bold text-[#111827] hover:bg-[#DCFCE7]"
                >
                  {isEn ? "Tomorrow 13:00" : "Besok 13.00"}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="catatan-cod"
                className="block text-xs font-extrabold text-[#111827]"
              >
                {isEn ? "Note for Seller (Optional)" : "Catatan untuk Penjual (Opsional)"}
              </label>
              <textarea
                id="catatan-cod"
                name="order_note"
                rows={2}
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder={
                  isEn
                    ? "Example: Wearing a yellow Unilak blazer at the front lobby."
                    : "Contoh: Pakai jaket almamater kuning di depan lobi."
                }
                className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3 py-2 text-base font-medium text-[#111827] placeholder:text-[#475569] sm:text-sm"
              />
            </div>

            {codError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-[#991B1B] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{codError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setCodProduct(null)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white px-4 py-2 text-xs font-bold text-[#111827]"
              >
                {isEn ? "Cancel" : "Batal"}
              </button>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-5 py-2 text-xs font-bold text-white hover:bg-[#166534]"
              >
                {isEn ? "Send COD Request" : "Kirim Permintaan COD"}
              </button>
            </div>
          </form>
        )}
      </ModalDialog>
    </main>
  );
}
