"use client";

import {
  AlertCircle,
  BadgeCheck,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Flag,
  Link2,
  Store,
  X,
  ZoomIn,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ModalDialog, ProductIllustration, WhatsAppIcon } from "@/components/CartoonVisuals";
import { useMarketplace } from "@/components/MarketplaceProvider";
import {
  CATEGORIES,
  EN_CATEGORY_LABELS,
  EN_CONDITION_LABELS,
  buildSellerSlug,
  formatRupiah,
  getDisplayLabel,
  getFacultyFullName,
  isOptimizableImageUrl,
  normalizeFacultyCode,
} from "@/lib/preview-data";

export function ListingDetailClient({ id }: { id: string }) {
  const {
    authUserId,
    profile,
    products,
    savedIds,
    toggleSave,
    showToast,
    codSpots,
    createOrder,
    submitReport,
    locale,
  } = useMarketplace();
  const isEn = locale === "en";

  const product = products.find((p) => p.id === id);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSpot, setSelectedSpot] = useState(
    product?.codSpots[0] ?? codSpots.find((c) => c.active)?.name ?? ""
  );
  const [proposedTime, setProposedTime] = useState("");
  const [note, setNote] = useState("");
  const [orderError, setOrderError] = useState("");
  const [createdOrderCode, setCreatedOrderCode] = useState("");

  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportError, setReportError] = useState("");
  const [reportSent, setReportSent] = useState(false);

  const uploadedPhotos = (product?.uploadedImages ?? []).slice(0, 5);
  const hasRealPhotos = uploadedPhotos.length > 0;

  useEffect(() => {
    if (!lightboxOpen || uploadedPhotos.length <= 1) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveSlide((prev) => (prev + 1) % uploadedPhotos.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveSlide((prev) => (prev - 1 + uploadedPhotos.length) % uploadedPhotos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, uploadedPhotos.length]);

  const applyQuickTime = (offsetDays: number, hourText: string) => {
    const base = new Date();
    base.setDate(base.getDate() + offsetDays);
    const yyyy = base.getFullYear();
    const mm = String(base.getMonth() + 1).padStart(2, "0");
    const dd = String(base.getDate()).padStart(2, "0");
    setProposedTime(`${yyyy}-${mm}-${dd}T${hourText}`);
    setOrderError("");
  };

  if (!product || product.hidden) {
    return (
      <main id="konten-utama" className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-3xl border-[3px] border-[#111827] bg-[#F0FDF4] p-8 text-center shadow-[5px_5px_0px_#111827]">
          <h1 className="text-2xl font-extrabold text-[#111827]">
            {isEn ? "Listing not found or hidden" : "Listing tidak ditemukan atau disembunyikan"}
          </h1>
          <p className="mt-2 text-sm font-medium text-[#334155]">
            {isEn
              ? "This listing may have been removed or temporarily hidden by an administrator during moderation."
              : "Listing ini mungkin sudah terhapus atau disembunyikan sementara oleh administrator melalui post-moderasi."}
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-6 py-2.5 text-sm font-bold text-white"
          >
            {isEn ? "Back to Home Catalog" : "Kembali ke Katalog Beranda"}
          </Link>
        </div>
      </main>
    );
  }

  const isSaved = savedIds.includes(product.id);
  const isSoldOut = !product.alwaysAvailable && product.stock <= 0;
  const safeSlideIndex = Math.min(activeSlide, Math.max(0, (hasRealPhotos ? uploadedPhotos.length : 3) - 1));
  const categoryObj = CATEGORIES.find((c) => c.id === product.category);
  const categoryLabel = isEn
    ? EN_CATEGORY_LABELS[product.category] ?? product.category
    : categoryObj?.label ?? product.category;
  const totalSlots = hasRealPhotos
    ? uploadedPhotos
    : isEn
      ? ["Main Slide (Illustration)", "Condition Detail", "COD Spot Area"]
      : ["Slide Utama (Ilustrasi)", "Detail Kondisi", "Area Spot COD"];

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSpot || !proposedTime.trim()) {
      setOrderError(
        isEn
          ? "Pick 1 COD spot and specify a meetup time first."
          : "Pilih 1 titik COD dan tentukan jadwal temu terlebih dahulu."
      );
      return;
    }
    const formatted = proposedTime.includes("T")
      ? proposedTime.replace("T", " ") + " WIB"
      : proposedTime;

    const res = await createOrder({
      product,
      quantity,
      codSpot: selectedSpot,
      proposedTime: formatted,
      note,
    });
    if (!res.ok) {
      setOrderError(
        res.error ?? (isEn ? "Failed to submit order." : "Gagal mengirim pesanan.")
      );
      return;
    }
    setOrderError("");
    setCreatedOrderCode(res.order?.code ?? "UM-BARU");
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportReason.trim()) {
      setReportError(
        isEn
          ? "Specify the violation or issue found."
          : "Sebutkan alasan pelanggaran atau kendala yang ditemukan."
      );
      return;
    }
    const res = await submitReport({
      targetType: "Listing",
      targetId: product.id,
      targetTitle: product.title,
      reason: reportReason.trim(),
    });
    if (!res.ok) {
      setReportError(
        res.error ?? (isEn ? "Failed to submit report." : "Gagal mengirim laporan.")
      );
      return;
    }
    setReportError("");
    setReportSent(true);
  };

  return (
    <main
      id="konten-utama"
      className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-6 lg:px-10"
    >
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-[#334155]">
        <ol className="flex flex-nowrap items-center gap-1.5 overflow-hidden">
          <li className="shrink-0">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#15803D]"
            >
              {isEn ? "Home" : "Beranda"}
            </Link>
          </li>
          <li aria-hidden="true" className="shrink-0 text-[#475569]">/</li>
          <li className="shrink-0">
            <Link
              href={`/?kat=${product.category}#katalog`}
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#15803D]"
            >
              {categoryLabel}
            </Link>
          </li>
          <li aria-hidden="true" className="shrink-0 text-[#475569]">/</li>
          <li aria-current="page" className="min-w-0 truncate text-[#111827]">
            {product.title}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-start">
        {/* 1. Galeri Foto (DOM & Mobile pertama; Desktop kolom kiri atas) */}
        <section
          className="space-y-3 lg:col-span-6 lg:col-start-1 lg:row-start-1"
          aria-label={isEn ? "Listing photo gallery" : "Galeri foto listing"}
        >
          <div
            className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-[#111827] ${
              hasRealPhotos ? "bg-[#F8FAFC] p-0" : `p-4 sm:p-6 ${product.cardBg}`
            }`}
          >
            {(product.isUmkm || product.price === 0 || isSoldOut) && (
              <span
                className={`pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-md border border-[#111827] px-2.5 py-1 text-xs font-extrabold shadow-sm ${
                  isSoldOut
                    ? "bg-[#FEF2F2] text-[#991B1B]"
                    : product.badgeTone === "green"
                      ? "bg-[#15803D] text-white"
                      : "bg-[#FACC15] text-[#111827]"
                }`}
              >
                {isSoldOut
                  ? isEn
                    ? "Sold Out"
                    : "Habis"
                  : isEn && product.price === 0 && !product.isUmkm
                    ? "Free Rp0"
                    : product.badge}
              </span>
            )}

            {hasRealPhotos && uploadedPhotos[safeSlideIndex] ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={
                  isEn
                    ? `Zoom photo ${safeSlideIndex + 1} of ${uploadedPhotos.length}`
                    : `Perbesar foto ${safeSlideIndex + 1} dari ${uploadedPhotos.length}`
                }
                className="group relative flex h-full w-full items-center justify-center bg-[#F8FAFC]"
              >
                <Image
                  unoptimized={!isOptimizableImageUrl(uploadedPhotos[safeSlideIndex])}
                  priority={safeSlideIndex === 0}
                  src={uploadedPhotos[safeSlideIndex]}
                  alt={
                    isEn
                      ? `${product.title} view ${safeSlideIndex + 1}`
                      : `${product.title} tampilan ${safeSlideIndex + 1}`
                  }
                  width={720}
                  height={540}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111827] bg-white/95 text-[#111827] shadow-sm transition-colors group-hover:bg-[#F0FDF4]"
                >
                  <ZoomIn className="h-4.5 w-4.5" />
                </span>
              </button>
            ) : (
              <div className="flex flex-col items-center gap-3 text-center">
                <ProductIllustration
                  type={product.illustration}
                  className="h-44 w-60"
                />
                <span className="rounded-lg border border-[#111827]/40 bg-white px-3 py-1 text-xs font-bold text-[#111827]">
                  Slide {safeSlideIndex + 1}/{totalSlots.length} •{" "}
                  {typeof totalSlots[safeSlideIndex] === "string" &&
                  !totalSlots[safeSlideIndex].startsWith("data:")
                    ? totalSlots[safeSlideIndex]
                    : isEn
                      ? "Compressed Photo"
                      : "Foto Terkompresi"}
                </span>
              </div>
            )}
          </div>

          {totalSlots.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {hasRealPhotos
                ? uploadedPhotos.map((imgUrl, idx) => (
                    <button
                      key={`thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-pressed={safeSlideIndex === idx}
                      aria-label={isEn ? `Show photo ${idx + 1}` : `Tampilkan foto ${idx + 1}`}
                      className={`overflow-hidden rounded-xl border-2 transition-all ${
                        safeSlideIndex === idx
                          ? "border-[#15803D] ring-2 ring-[#15803D]/30"
                          : "border-[#111827]/40 opacity-80 hover:border-[#111827] hover:opacity-100"
                      }`}
                    >
                      <Image
                        unoptimized={!isOptimizableImageUrl(imgUrl)}
                        src={imgUrl}
                        alt=""
                        width={72}
                        height={54}
                        className="h-12 w-16 object-cover"
                      />
                    </button>
                  ))
                : totalSlots.map((_, idx) => (
                    <button
                      key={`slot-${idx}`}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-pressed={safeSlideIndex === idx}
                      className={`min-h-11 rounded-xl border-2 border-[#111827] px-3.5 text-xs font-bold ${
                        safeSlideIndex === idx
                          ? "bg-[#15803D] text-white"
                          : "bg-white text-[#111827] hover:bg-[#F0FDF4]"
                      }`}
                    >
                      {isEn ? `Photo ${idx + 1}` : `Foto ${idx + 1}`}
                    </button>
                  ))}
            </div>
          )}
        </section>

        {/* 2. Info Listing (H1) & Form Pesan COD (DOM kedua agar Mobile & Heading H1->H2 tepat; Desktop kolom kanan) */}
        <section className="space-y-4 sm:space-y-5 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <div className="space-y-3 rounded-2xl border-2 border-[#111827] bg-white p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="rounded-md border border-[#111827]/40 bg-[#FEF9C3] px-2.5 py-1 text-[#111827]">
                {getDisplayLabel(locale, product.condition, EN_CONDITION_LABELS)}
              </span>
              <span
                className={
                  isSoldOut ? "font-extrabold text-[#991B1B]" : "font-extrabold text-[#14532D]"
                }
              >
                {product.alwaysAvailable
                  ? isEn
                    ? "Always available"
                    : "Stok selalu tersedia"
                  : isSoldOut
                    ? isEn
                      ? "Sold Out (Stock 0)"
                      : "Terjual (Stok 0)"
                    : isEn
                      ? `Stock left: ${product.stock}`
                      : `Sisa stok: ${product.stock}`}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold leading-tight text-[#111827]">
              {product.title}
            </h1>

            <p className="text-2xl font-extrabold text-[#15803D]">
              {formatRupiah(product.price, locale)}{" "}
              <span className="text-xs font-bold text-[#475569]">
                {isEn ? "• Cash COD 0% Admin Fee" : "• COD Tunai 0% Biaya Admin"}
              </span>
            </p>

            <p className="text-sm font-medium leading-relaxed text-[#334155]">
              {product.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              {!isSoldOut && !createdOrderCode && (
                <a
                  href="#form-ajukan-cod"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-5 py-2 text-xs font-bold text-white hover:bg-[#166534] lg:hidden"
                >
                  {isEn
                    ? `Request COD Now (${formatRupiah(product.price, locale)})`
                    : `Ajukan COD Sekarang (${product.priceLabel})`}
                </a>
              )}
              <div
                role="group"
                aria-label={isEn ? "Listing actions" : "Aksi listing"}
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => toggleSave(product.id)}
                  aria-pressed={isSaved}
                  aria-label={
                    isSaved
                      ? isEn
                        ? "Remove from saved listings"
                        : "Hapus dari daftar simpanan"
                      : isEn
                        ? "Save listing"
                        : "Simpan listing"
                  }
                  data-tooltip={
                    isSaved
                      ? isEn
                        ? "Saved"
                        : "Tersimpan"
                      : isEn
                        ? "Save listing"
                        : "Simpan listing"
                  }
                  data-tip-align="start"
                  className={`icon-tip inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] transition-transform active:scale-95 ${
                    isSaved
                      ? "bg-[#FACC15] text-[#111827]"
                      : "bg-white text-[#111827] hover:bg-[#F0FDF4]"
                  }`}
                >
                  <Bookmark
                    className="h-5 w-5"
                    fill={isSaved ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const shareUrl =
                      typeof window !== "undefined" ? window.location.href : "";
                    const text = isEn
                      ? `Check out "${product.title}" (${formatRupiah(product.price, "en")}) on UnilakMart: ${shareUrl}`
                      : `Lihat "${product.title}" (${formatRupiah(product.price)}) di UnilakMart: ${shareUrl}`;
                    window.open(
                      `https://wa.me/?text=${encodeURIComponent(text)}`,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                  aria-label={isEn ? "Share to WhatsApp" : "Bagikan ke WhatsApp"}
                  data-tooltip={isEn ? "Share to WhatsApp" : "Bagikan ke WhatsApp"}
                  className="icon-tip inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#DCFCE7] text-[#14532D] transition-transform hover:bg-[#BBF7D0] active:scale-95"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const shareUrl =
                      typeof window !== "undefined" ? window.location.href : "";
                    try {
                      await navigator.clipboard.writeText(shareUrl);
                      setCopiedLink(true);
                      setTimeout(() => setCopiedLink(false), 1800);
                      showToast(
                        isEn
                          ? "Listing link copied to clipboard."
                          : "Tautan barang berhasil disalin."
                      );
                    } catch {
                      showToast(
                        isEn
                          ? "Copy the link from your browser address bar."
                          : "Salin tautan dari bilah alamat browser."
                      );
                    }
                  }}
                  aria-label={isEn ? "Copy listing link" : "Salin tautan barang"}
                  data-tooltip={
                    copiedLink
                      ? isEn
                        ? "Link copied"
                        : "Tautan disalin"
                      : isEn
                        ? "Copy link"
                        : "Salin link"
                  }
                  className={`icon-tip inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] transition-transform active:scale-95 ${
                    copiedLink
                      ? "bg-[#15803D] text-white"
                      : "bg-white text-[#111827] hover:bg-[#F0FDF4]"
                  }`}
                >
                  {copiedLink ? (
                    <Check className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Link2 className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReportReason("");
                    setReportError("");
                    setReportSent(false);
                    setReportOpen(true);
                  }}
                  aria-label={isEn ? "Report listing" : "Laporkan listing"}
                  data-tooltip={isEn ? "Report listing" : "Laporkan listing"}
                  className="icon-tip inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#991B1B]/70 bg-white text-[#991B1B] transition-transform hover:bg-[#FEF2F2] active:scale-95"
                >
                  <Flag className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Form Pesanan COD Langsung */}
          <div
            id="form-ajukan-cod"
            className="rounded-2xl border-2 border-[#111827] bg-white p-6"
          >
            <h2 className="text-lg font-extrabold text-[#111827]">
              {isEn ? "Create Order & Propose COD Spot" : "Buat Pesanan & Ajukan Spot COD"}
            </h2>

            {createdOrderCode ? (
              <div
                role="status"
                className="mt-4 space-y-3 rounded-2xl border-2 border-[#111827] bg-[#F0FDF4] p-4"
              >
                <p className="text-sm font-extrabold text-[#15803D]">
                  {isEn
                    ? `Order ${createdOrderCode} submitted!`
                    : `Pesanan ${createdOrderCode} berhasil dikirim!`}
                </p>
                <p className="text-xs font-medium text-[#111827]">
                  {isEn ? (
                    <>
                      Total cash to pay on meetup:{" "}
                      <strong>{formatRupiah(product.price * quantity, locale)}</strong> at{" "}
                      <strong>{selectedSpot}</strong>.
                    </>
                  ) : (
                    <>
                      Total bayar tunai saat ketemuan:{" "}
                      <strong>{formatRupiah(product.price * quantity)}</strong> di{" "}
                      <strong>{selectedSpot}</strong>.
                    </>
                  )}
                </p>
                <Link
                  href="/pesanan"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-5 py-2 text-xs font-bold text-white"
                >
                  {isEn ? "Track Status in Orders" : "Pantau Status di Halaman Pesanan"}
                </Link>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="mt-4 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="detail-spot-cod"
                      className="block text-xs font-extrabold text-[#111827]"
                    >
                      {isEn ? "Choose 1 Supported COD Spot" : "Pilih 1 Spot COD Didukung"}
                    </label>
                    <select
                      id="detail-spot-cod"
                      value={selectedSpot}
                      onChange={(e) => setSelectedSpot(e.target.value)}
                      className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-semibold text-[#111827] sm:text-sm"
                    >
                      {product.codSpots.map((spot) => (
                        <option key={spot} value={spot}>
                          {spot}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="detail-jumlah"
                      className="block text-xs font-extrabold text-[#111827]"
                    >
                      {isEn ? "Qty" : "Jumlah"}
                    </label>
                    <input
                      id="detail-jumlah"
                      type="number"
                      min={1}
                      max={product.alwaysAvailable ? 20 : product.stock}
                      inputMode="numeric"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-bold text-[#111827] sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="detail-jam-cod"
                    className="block text-xs font-extrabold text-[#111827]"
                  >
                    {isEn ? "Proposed Meetup Date & Time" : "Usulan Hari & Jam Ketemuan"}
                  </label>
                  <input
                    id="detail-jam-cod"
                    type="datetime-local"
                    value={proposedTime}
                    onChange={(e) => {
                      setProposedTime(e.target.value);
                      setOrderError("");
                    }}
                    className="mt-1 min-h-11 w-full rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-medium text-[#111827] sm:text-sm"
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
                    htmlFor="detail-catatan"
                    className="block text-xs font-extrabold text-[#111827]"
                  >
                    {isEn ? "Order Note (Optional)" : "Catatan Pesanan (Opsional)"}
                  </label>
                  <textarea
                    id="detail-catatan"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      isEn
                        ? "Example: Meet by the lobby staircase table."
                        : "Contoh: Ketemuan di meja dekat tangga lobi."
                    }
                    className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3 py-2 text-base font-medium text-[#111827] sm:text-sm"
                  />
                </div>

                {orderError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-[#991B1B] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{orderError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSoldOut}
                  className={`inline-flex min-h-11 w-full items-center justify-center rounded-full border-2 border-[#111827] px-5 py-2.5 text-sm font-bold ${
                    isSoldOut
                      ? "bg-[#E2E8F0] text-[#334155]"
                      : "bg-[#15803D] text-white shadow-[3px_3px_0px_#111827] hover:bg-[#166534]"
                  }`}
                >
                  {isSoldOut
                    ? isEn
                      ? "Sold Out (Stock Empty)"
                      : "Barang Terjual (Stok Kosong)"
                    : isEn
                      ? `Order COD (${formatRupiah(product.price * quantity, locale)})`
                      : `Pesan COD (${formatRupiah(product.price * quantity)})`}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* 3. Profil Publik Penjual + Ulasan (Desktop di bawah foto; Mobile di bawah form COD) */}
        <section
          aria-label={isEn ? "Seller profile and buyer reviews" : "Profil penjual dan ulasan pembeli"}
          className="space-y-3 rounded-2xl border-2 border-[#111827] bg-[#F8FAFC] p-4 sm:p-5 lg:col-span-6 lg:col-start-1 lg:row-start-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#111827] bg-[#FACC15] text-sm font-extrabold text-[#111827]">
                {product.sellerName.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <Link
                  href={`/penjual/${buildSellerSlug(product.sellerName, product.sellerId)}`}
                  className="inline-flex min-h-11 items-center text-sm font-extrabold text-[#111827] underline decoration-2 underline-offset-4 hover:text-[#15803D]"
                >
                  {product.sellerName}
                </Link>
                <p className="-mt-1.5 text-xs font-semibold text-[#334155]">
                  {product.sellerProdi} • {getFacultyFullName(product.faculty)}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {product.sellerVerified && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-[#15803D] bg-[#DCFCE7] px-2.5 py-1 text-xs font-extrabold text-[#14532D]">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{isEn ? "KTM Verified" : "KTM Terverifikasi"}</span>
                </span>
              )}
              <Link
                href={`/penjual/${buildSellerSlug(product.sellerName, product.sellerId)}`}
                aria-label={isEn ? "View seller storefront" : "Lihat etalase penjual"}
                data-tooltip={isEn ? "View storefront" : "Lihat etalase"}
                data-tip-align="end"
                className="icon-tip inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827] hover:bg-[#F0FDF4]"
              >
                <Store className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <p className="text-xs font-medium text-[#475569]">
            {isEn
              ? "Seller's WhatsApp number is hidden and only unlocked once the seller approves your COD meetup schedule."
              : "Nomor WhatsApp penjual dirahasiakan dan baru terbuka setelah penjual menyetujui jadwal COD."}
          </p>

          {product.reviews && product.reviews.length > 0 && (
            <div className="space-y-2 border-t border-[#111827]/15 pt-3">
              <h2 className="text-xs font-extrabold text-[#111827]">
                {isEn
                  ? `Buyer Reviews (${product.reviews.length})`
                  : `Ulasan Pembeli (${product.reviews.length})`}
              </h2>
              {product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-[#111827]/20 bg-white p-3 text-xs"
                >
                  <p className="font-extrabold text-[#15803D]">
                    {rev.rating}/5 • {rev.authorLabel}
                  </p>
                  <p className="mt-1 font-medium text-[#111827]">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Barang Serupa */}
      {(() => {
        const relatedProducts = products
          .filter((item) => !item.hidden && item.id !== product.id)
          .sort((a, b) => {
            const aScore =
              (a.category === product.category ? 2 : 0) +
              (normalizeFacultyCode(a.faculty) === normalizeFacultyCode(product.faculty) ? 1 : 0);
            const bScore =
              (b.category === product.category ? 2 : 0) +
              (normalizeFacultyCode(b.faculty) === normalizeFacultyCode(product.faculty) ? 1 : 0);
            return bScore - aScore;
          })
          .slice(0, 4);
        if (relatedProducts.length === 0) return null;
        return (
          <section aria-labelledby="judul-barang-serupa" className="space-y-4 pt-2">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="judul-barang-serupa"
                className="text-lg font-extrabold text-[#111827] sm:text-xl"
              >
                {isEn ? "Similar Listings" : "Barang Serupa"}
              </h2>
              <Link
                href={`/?kat=${product.category}#katalog`}
                className="inline-flex min-h-11 items-center text-xs font-extrabold text-[#15803D] hover:underline sm:text-sm"
              >
                {isEn ? "View category" : "Lihat kategori ini"}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <article
                  key={rel.id}
                  className="listing-card-shell flex flex-col overflow-hidden rounded-2xl border-2 border-[#111827] bg-white transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111827]"
                >
                  <div
                    className={`relative flex h-32 items-center justify-center overflow-hidden border-b-2 border-[#111827] sm:h-36 ${
                      rel.uploadedImages && rel.uploadedImages[0] ? "p-0" : "p-3"
                    } ${rel.cardBg}`}
                  >
                    {rel.uploadedImages && rel.uploadedImages[0] ? (
                      <Image
                        unoptimized={!isOptimizableImageUrl(rel.uploadedImages[0])}
                        src={rel.uploadedImages[0]}
                        alt={rel.title}
                        width={360}
                        height={240}
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="card-zoom-img h-full w-full object-cover"
                      />
                    ) : (
                      <ProductIllustration type={rel.illustration} className="h-20 w-28" />
                    )}
                  </div>
                  <div className="space-y-1 p-3">
                    <p className="text-sm font-extrabold text-[#15803D]">
                      {formatRupiah(rel.price, locale)}
                    </p>
                    <h3 className="line-clamp-2 text-xs font-extrabold leading-snug text-[#111827] sm:text-sm">
                      <Link href={`/listing/${rel.id}`} className="card-link hover:underline">
                        {rel.title}
                      </Link>
                    </h3>
                    <p className="truncate text-[11px] font-medium text-[#475569]">
                      {isEn ? EN_CONDITION_LABELS[rel.condition] : rel.condition} •{" "}
                      {normalizeFacultyCode(rel.faculty)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })()}

      {/* Modal Lapor Pelanggaran FR-16 */}
      <ModalDialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        titleId="judul-modal-lapor"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="judul-modal-lapor" className="text-lg font-extrabold text-[#111827]">
            {isEn ? "Report Listing Violation" : "Laporkan Pelanggaran Listing"}
          </h2>
          <button
            type="button"
            onClick={() => setReportOpen(false)}
            aria-label={isEn ? "Close report dialog" : "Tutup dialog laporan"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#F8FAFC] text-[#111827]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {reportSent ? (
          <div role="status" className="mt-4 space-y-3 rounded-2xl border-2 border-[#111827] bg-[#F0FDF4] p-4">
            <p className="text-sm font-bold text-[#15803D]">
              {isEn
                ? "Report received for administrator review."
                : "Laporan diterima untuk ditinjau administrator."}
            </p>
            {Boolean(authUserId) && profile.systemRole === "admin" && (
              <Link
                href="/admin"
                onClick={() => setReportOpen(false)}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-[#111827] bg-[#15803D] px-4 py-2 text-xs font-bold text-white"
              >
                {isEn ? "View Report Queue in Admin" : "Lihat Antrean Laporan di Panel Admin"}
              </Link>
            )}
          </div>
        ) : (
          <form onSubmit={handleReportSubmit} className="mt-4 space-y-4">
            <p className="text-xs font-medium text-[#334155]">
              {isEn
                ? "Report prohibited items/services (cigarettes/vapes, alcohol, pirated goods, assignment-writing services) or inaccurate item conditions."
                : "Laporkan barang/jasa terlarang (rokok/vape, miras, bajakan, joki tugas/skripsi) atau ketidaksesuaian kondisi barang."}
            </p>
            <div>
              <label
                htmlFor="alasan-laporan"
                className="block text-xs font-extrabold text-[#111827]"
              >
                {isEn ? "Reason for Report" : "Alasan Pelaporan"}
              </label>
              <textarea
                id="alasan-laporan"
                rows={3}
                value={reportReason}
                onChange={(e) => {
                  setReportReason(e.target.value);
                  setReportError("");
                }}
                placeholder={
                  isEn
                    ? "Describe the suspected violation specifically..."
                    : "Jelaskan dugaan pelanggaran secara spesifik..."
                }
                className="mt-1 w-full rounded-xl border-2 border-[#111827] bg-white px-3 py-2 text-base font-medium text-[#111827] sm:text-sm"
              />
            </div>
            {reportError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-[#991B1B] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{reportError}</span>
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="min-h-11 rounded-xl border-2 border-[#111827] bg-white px-4 text-xs font-bold"
              >
                {isEn ? "Cancel" : "Batal"}
              </button>
              <button
                type="submit"
                className="min-h-11 rounded-full border-2 border-[#111827] bg-[#991B1B] px-5 text-xs font-bold text-white"
              >
                {isEn ? "Submit Report" : "Kirim Laporan"}
              </button>
            </div>
          </form>
        )}
      </ModalDialog>

      {/* Lightbox Zoom Foto Listing (native <dialog>) */}
      {hasRealPhotos && uploadedPhotos[safeSlideIndex] && (
        <ModalDialog
          id="dialog-zoom-foto"
          open={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          titleId="judul-zoom-foto"
          maxWidthClass="max-w-3xl"
        >
          <div className="flex items-center justify-between gap-3">
            <h1 id="judul-zoom-foto" className="truncate text-sm font-extrabold text-[#111827] sm:text-base">
              {product.title} ({safeSlideIndex + 1}/{uploadedPhotos.length})
            </h1>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={isEn ? "Close photo preview" : "Tutup pratinjau foto"}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#F8FAFC] text-[#111827] hover:bg-[#F0FDF4]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative mt-3 flex max-h-[72svh] items-center justify-center overflow-hidden rounded-2xl border-2 border-[#111827] bg-[#F8FAFC]">
            <Image
              unoptimized={!isOptimizableImageUrl(uploadedPhotos[safeSlideIndex])}
              src={uploadedPhotos[safeSlideIndex]}
              alt={
                isEn
                  ? `${product.title} zoomed view ${safeSlideIndex + 1}`
                  : `${product.title} tampilan diperbesar ${safeSlideIndex + 1}`
              }
              width={1080}
              height={810}
              sizes="(max-width: 768px) 92vw, 760px"
              className="max-h-[70svh] w-auto object-contain"
            />
          </div>

          {uploadedPhotos.length > 1 && (
            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (prev) => (prev - 1 + uploadedPhotos.length) % uploadedPhotos.length
                  )
                }
                aria-label={isEn ? "Previous photo" : "Foto sebelumnya"}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border-2 border-[#111827] bg-white px-3.5 text-xs font-bold text-[#111827] hover:bg-[#F0FDF4]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>{isEn ? "Prev" : "Sebelumnya"}</span>
              </button>
              <span className="text-xs font-extrabold text-[#475569]">
                {safeSlideIndex + 1} / {uploadedPhotos.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % uploadedPhotos.length)
                }
                aria-label={isEn ? "Next photo" : "Foto berikutnya"}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border-2 border-[#111827] bg-white px-3.5 text-xs font-bold text-[#111827] hover:bg-[#F0FDF4]"
              >
                <span>{isEn ? "Next" : "Berikutnya"}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </ModalDialog>
      )}
    </main>
  );
}
