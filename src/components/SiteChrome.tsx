"use client";

import {
  ArrowUp,
  Bookmark,
  Download,
  Globe,
  LogOut,
  MapPin,
  Menu,
  Moon,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ModalDialog } from "@/components/CartoonVisuals";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { UnilakMartLogo } from "@/components/UnilakMartLogo";
import { useMarketplace } from "@/components/MarketplaceProvider";

function DesktopNavLinks({
  activeOrdersCount,
  locale,
}: {
  activeOrdersCount: number;
  locale: "id" | "en";
}) {
  const pathname = usePathname();
  const isActivePath = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      aria-label={locale === "en" ? "Primary navigation" : "Navigasi utama"}
      className="hidden items-center gap-1 md:flex lg:gap-1.5"
    >
      <Link
        href="/"
        aria-current={isActivePath("/") ? "page" : undefined}
        className={`inline-flex min-h-11 items-center rounded-xl px-2.5 text-xs font-bold transition-colors lg:px-3.5 lg:text-sm ${
          isActivePath("/")
            ? "bg-[#DCFCE7] text-[#14532D] underline decoration-2 underline-offset-4"
            : "text-[#111827] hover:bg-[#F0FDF4]"
        }`}
      >
        {locale === "en" ? "Home" : "Beranda"}
      </Link>
      <Link
        href="/jual"
        aria-current={isActivePath("/jual") ? "page" : undefined}
        className={`inline-flex min-h-11 items-center rounded-full border-2 border-[#111827] px-3 text-xs font-extrabold transition-transform active:translate-x-[1px] active:translate-y-[1px] lg:px-4 lg:text-sm ${
          isActivePath("/jual")
            ? "bg-[#15803D] text-white"
            : "bg-[#FACC15] text-[#111827] hover:bg-[#FDE047]"
        }`}
      >
        {locale === "en" ? "+ Sell" : "+ Jual"}
      </Link>
      <Link
        href="/pesanan"
        aria-current={isActivePath("/pesanan") ? "page" : undefined}
        className={`inline-flex min-h-11 items-center gap-1 rounded-xl px-2.5 text-xs font-bold transition-colors lg:gap-1.5 lg:px-3.5 lg:text-sm ${
          isActivePath("/pesanan")
            ? "bg-[#DCFCE7] text-[#14532D] underline decoration-2 underline-offset-4"
            : "text-[#111827] hover:bg-[#F0FDF4]"
        }`}
      >
        <span>{locale === "en" ? "Orders" : "Pesanan"}</span>
        {activeOrdersCount > 0 && (
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FACC15] px-1.5 text-[11px] font-extrabold text-[#111827] ring-1 ring-[#111827]">
            {activeOrdersCount}
          </span>
        )}
      </Link>
    </nav>
  );
}

function FooterCtaBanner({ locale }: { locale: "id" | "en" }) {
  const pathname = usePathname();
  const isEn = locale === "en";
  if (
    pathname.startsWith("/jual") ||
    pathname.startsWith("/masuk") ||
    pathname.startsWith("/daftar") ||
    pathname.startsWith("/lupa-sandi") ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  return (
    <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-[#111827] bg-[#F0FDF4] p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="flex items-center gap-3.5">
        <UnilakMartLogo className="h-11 w-11 shrink-0" />
        <div>
          <p className="text-sm font-extrabold text-[#111827] sm:text-base">
            {isEn
              ? "Got textbooks, dorm gear, or student UMKM products?"
              : "Punya buku kuliah, barang kos, atau produk UMKM?"}
          </p>
          <p className="text-xs font-medium text-[#334155]">
            {isEn
              ? "List for free with 0% admin fee and meet safely at Unilak campus COD spots."
              : "Tayang gratis dengan 0% biaya admin, langsung COD aman di titik kampus Unilak."}
          </p>
        </div>
      </div>
      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
        <Link
          href="/jual"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border-2 border-[#111827] bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#111827] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FDE047] active:translate-y-0 sm:flex-none"
        >
          {isEn ? "+ Post Listing Free" : "+ Pasang Listing Gratis"}
        </Link>
        <Link
          href="/#katalog"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border-2 border-[#111827] bg-white px-4 py-2 text-xs font-bold text-[#111827] transition-colors hover:bg-[#DCFCE7] active:translate-y-0 sm:flex-none"
        >
          {isEn ? "Browse Catalog" : "Jelajah Katalog"}
        </Link>
      </div>
    </div>
  );
}

function MobileBottomNav({
  activeOrdersCount,
  isLoggedIn,
  locale,
}: {
  activeOrdersCount: number;
  isLoggedIn: boolean;
  locale: "id" | "en";
}) {
  const pathname = usePathname();
  const isActivePath = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const accountHref = isLoggedIn ? "/profil" : "/masuk";
  const accountActive = isLoggedIn
    ? isActivePath("/profil") || isActivePath("/admin")
    : isActivePath("/masuk") ||
      isActivePath("/daftar") ||
      isActivePath("/lupa-sandi") ||
      isActivePath("/profil");

  return (
    <nav
      aria-label="Navigasi bawah mobile"
      style={{ viewTransitionName: "site-bottom-nav" }}
      className="fixed inset-x-0 bottom-0 z-40 select-none border-t-2 border-[#111827] bg-white pt-1.5 pr-[max(0.5rem,env(safe-area-inset-right,0px))] pb-[max(0.45rem,env(safe-area-inset-bottom,0px))] pl-[max(0.5rem,env(safe-area-inset-left,0px))] md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 gap-1">
        <li>
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-transform active:scale-95 ${
              pathname === "/"
                ? "bg-[#DCFCE7] text-[#14532D] ring-1 ring-[#111827]"
                : "text-[#111827] hover:bg-[#F0FDF4]"
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <path d="M3 9.5 10 3l7 6.5V17a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1V9.5Z" />
            </svg>
            <span className="text-[10px] font-bold leading-none">
              {locale === "en" ? "Home" : "Beranda"}
            </span>
          </Link>
        </li>

        <li>
          <Link
            href="/#katalog"
            onClick={() => {
              if (typeof window !== "undefined" && window.location.pathname === "/") {
                document.getElementById("cari-produk")?.focus();
              }
            }}
            className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[#111827] transition-transform hover:bg-[#F0FDF4] active:scale-95"
          >
            <svg
              viewBox="0 0 20 20"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4 4" strokeLinecap="round" />
            </svg>
            <span className="text-[10px] font-bold leading-none">
              {locale === "en" ? "Search" : "Cari"}
            </span>
          </Link>
        </li>

        <li>
          <Link
            href="/jual"
            aria-current={isActivePath("/jual") ? "page" : undefined}
            className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-[#111827] px-1 py-1 transition-transform active:scale-95 ${
              isActivePath("/jual")
                ? "bg-[#15803D] text-white"
                : "bg-[#FACC15] text-[#111827]"
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M10 4v12M4 10h12" strokeLinecap="round" />
            </svg>
            <span className="text-[10px] font-extrabold leading-none">
              {locale === "en" ? "Sell" : "Jual"}
            </span>
          </Link>
        </li>

        <li>
          <Link
            href="/pesanan"
            aria-label={
              activeOrdersCount > 0
                ? locale === "en"
                  ? `Orders (${activeOrdersCount} active)`
                  : `Pesanan (${activeOrdersCount} aktif)`
                : undefined
            }
            aria-current={isActivePath("/pesanan") ? "page" : undefined}
            className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-transform active:scale-95 ${
              isActivePath("/pesanan")
                ? "bg-[#DCFCE7] text-[#14532D] ring-1 ring-[#111827]"
                : "text-[#111827] hover:bg-[#F0FDF4]"
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="12" height="13" rx="2" />
              <path d="M7 8h6M7 11.5h4" strokeLinecap="round" />
            </svg>
            <span className="text-[10px] font-bold leading-none">
              {locale === "en" ? "Orders" : "Pesanan"}
            </span>
            {activeOrdersCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-0.5 right-[calc(50%-18px)] flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FACC15] px-1 text-[10px] font-extrabold text-[#111827] ring-1 ring-[#111827]"
              >
                {activeOrdersCount}
              </span>
            )}
          </Link>
        </li>

        <li>
          <Link
            href={accountHref}
            aria-current={accountActive ? "page" : undefined}
            className={`relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-transform active:scale-95 ${
              accountActive
                ? "bg-[#DCFCE7] text-[#14532D] ring-1 ring-[#111827]"
                : "text-[#111827] hover:bg-[#F0FDF4]"
            }`}
          >
            <svg
              viewBox="0 0 20 20"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <circle cx="10" cy="7" r="3.2" />
              <path d="M4 17a6 6 0 0 1 12 0" strokeLinecap="round" />
            </svg>
            <span className="text-[10px] font-bold leading-none">
              {isLoggedIn
                ? locale === "en"
                  ? "Profile"
                  : "Profil"
                : locale === "en"
                  ? "Sign In"
                  : "Masuk"}
            </span>
            {isLoggedIn && (
              <span
                aria-hidden="true"
                className="absolute top-1 right-[calc(50%-14px)] h-2.5 w-2.5 rounded-full bg-[#15803D] ring-2 ring-white"
              />
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

function subscribeStandaloneMode(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(display-mode: standalone)");
  mq.addEventListener("change", onStoreChange);
  window.addEventListener("appinstalled", onStoreChange);
  return () => {
    mq.removeEventListener("change", onStoreChange);
    window.removeEventListener("appinstalled", onStoreChange);
  };
}

function getStandaloneModeSnapshot() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone)
  );
}

function subscribeBackToTop(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getBackToTopSnapshot() {
  return typeof window !== "undefined" && window.scrollY > 520;
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const router = useRouter();
  const {
    authUserId,
    signOutAccount,
    searchQuery,
    setSearchQuery,
    savedIds,
    onlySaved,
    setOnlySaved,
    orders,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    profile,
    locale,
    toggleLocale,
    resolvedTheme,
    themePreference,
    toggleTheme,
    resetThemeToSystem,
    toastMessage,
    showToast,
  } = useMarketplace();
  const isLoggedIn = Boolean(authUserId);
  const showAdminLink = isLoggedIn && profile.systemRole === "admin";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [isIOSDevice, setIsIOSDevice] = useState(false);
  const [installedInSession, setInstalledInSession] = useState(false);
  const [installPromptEvent, setInstallPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const showBackToTop = useSyncExternalStore(
    subscribeBackToTop,
    getBackToTopSnapshot,
    () => false
  );
  const headerRef = useRef<HTMLElement>(null);
  const isStandaloneDisplay = useSyncExternalStore(
    subscribeStandaloneMode,
    getStandaloneModeSnapshot,
    () => false
  );
  const isStandalonePwa = isStandaloneDisplay || installedInSession;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPromptEvent(event as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstallPromptEvent(null);
      setInstalledInSession(true);
      setInstallGuideOpen(false);
      showToast(
        locale === "en"
          ? "UnilakMart has been added to your home screen."
          : "UnilakMart berhasil dipasang ke layar utama."
      );
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, [locale, showToast]);

  const handleInstallPwaClick = async () => {
    setMobileMenuOpen(false);
    if (installPromptEvent) {
      await installPromptEvent.prompt();
      const choice = await installPromptEvent.userChoice;
      setInstallPromptEvent(null);
      if (choice.outcome === "accepted") {
        setInstalledInSession(true);
      }
      return;
    }
    const ua = typeof window !== "undefined" ? window.navigator.userAgent : "";
    setIsIOSDevice(
      /iPad|iPhone|iPod/.test(ua) &&
        !("MSStream" in (window as unknown as Record<string, unknown>))
    );
    setInstallGuideOpen(true);
  };

  const handleHeaderSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    setMobileMenuOpen(false);
    try {
      await signOutAccount();
      if (typeof window !== "undefined" && window.location.pathname.startsWith("/admin")) {
        router.replace("/");
        router.refresh();
        return;
      }
      router.refresh();
    } finally {
      setSigningOut(false);
      setConfirmLogoutOpen(false);
    }
  };

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const syncHeaderHeight = () => {
      const h = Math.ceil(headerEl.getBoundingClientRect().height);
      document.documentElement.style.setProperty("--site-header-height", `${h}px`);
    };

    syncHeaderHeight();
    const ro = new ResizeObserver(syncHeaderHeight);
    ro.observe(headerEl);
    return () => ro.disconnect();
  }, []);

  // WCAG 1.4.13: izinkan tombol Escape menutup tooltip .icon-tip & menu mobile tanpa memindahkan fokus
  useEffect(() => {
    const dismissTips = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      document
        .querySelectorAll<HTMLElement>(".icon-tip:hover, .icon-tip:focus-visible")
        .forEach((el) => {
          el.setAttribute("data-tip-dismissed", "true");
          const clear = () => el.removeAttribute("data-tip-dismissed");
          el.addEventListener("pointerleave", clear, { once: true });
          el.addEventListener("blur", clear, { once: true });
        });
    };
    document.addEventListener("keydown", dismissTips);
    return () => document.removeEventListener("keydown", dismissTips);
  }, []);

  const visibleNotifications = isLoggedIn ? notifications : [];
  const unreadCount = visibleNotifications.filter((n) => !n.read).length;
  const activeOrdersCount = isLoggedIn
    ? orders.filter(
        (o) =>
          o.status === "Menunggu" ||
          o.status === "Dijadwalkan" ||
          o.status === "Sudah Diserahkan"
      ).length
    : 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      router.push("/#katalog");
    } else {
      document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isEn = locale === "en";
  const isDark = resolvedTheme === "dark";

  return (
    <div className="flex min-h-dvh flex-col text-[#111827]">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:border-2 focus:border-[#111827] focus:bg-[#FACC15] focus:px-4 focus:py-2.5 focus:font-bold focus:text-[#111827]"
      >
        {isEn ? "Skip to main content" : "Lewati ke konten utama"}
      </a>

      {/* Header satu baris bersih di desktop, ringkas di mobile */}
      <header
        ref={headerRef}
        style={{ viewTransitionName: "site-header" }}
        className="border-b-2 border-[#111827] bg-white lg:sticky lg:top-0 lg:z-40"
      >
        <div className="mx-auto max-w-[1440px] px-3 py-2 sm:px-5 lg:px-10 lg:py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 xl:gap-4">
            <Link
              href="/"
              className="group inline-flex min-h-11 items-center gap-2 rounded-xl py-0.5 pr-1 lg:gap-2.5"
            >
              <UnilakMartLogo className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105 lg:h-10 lg:w-10" />
              <span className="text-base font-extrabold tracking-tight text-[#111827] xl:text-xl">
                unilakmart.id
              </span>
            </Link>

            {/* Form Pencarian dalam <search> semantik */}
            <search className="order-3 w-full lg:order-2 lg:w-auto lg:max-w-xs lg:flex-1 xl:max-w-md">
              <form onSubmit={handleSearchSubmit}>
                <label htmlFor="cari-produk" className="sr-only">
                  {isEn
                    ? "Search textbooks, student UMKM snacks, or dorm items at Unilak"
                    : "Cari buku kuliah, jajanan UMKM, atau perlengkapan kos di Unilak"}
                </label>
                <div className="search-bar-shell flex min-h-11 items-center rounded-xl border-2 border-[#111827] bg-[#F8FAFC] pl-3 pr-0.5 py-0.5 transition-colors focus-within:bg-white">
                  <input
                    id="cari-produk"
                    name="q"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isEn
                        ? "Search books, dorm items, or UMKM..."
                        : "Cari buku, barang kos, atau UMKM..."
                    }
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="search"
                    className="min-h-10 w-full min-w-0 bg-transparent text-base font-medium text-[#111827] placeholder:text-[#475569] focus:outline-none sm:text-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="mr-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#111827] hover:bg-[#E2E8F0]"
                      aria-label={
                        isEn ? "Clear search query" : "Hapus kata kunci pencarian"
                      }
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="submit"
                    aria-label={
                      isEn ? "Search catalog products" : "Cari produk di katalog"
                    }
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FACC15] text-[#111827] ring-1 ring-[#111827] hover:bg-[#FDE047] active:translate-x-[1px] active:translate-y-[1px]"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <circle cx="8.5" cy="8.5" r="5.5" />
                      <path d="M13 13L17 17" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </form>
            </search>

            {/* Navigasi Utama + Bahasa ID/EN + Tema Dark/Light + Lonceng Notifikasi + Akun */}
            <div className="order-2 flex items-center gap-1.5 lg:order-3 lg:gap-2">
              <Suspense
                fallback={
                  <div className="hidden items-center gap-1.5 md:flex">
                    <span className="inline-flex min-h-11 items-center px-3.5 text-sm font-bold text-[#111827]">
                      {isEn ? "Home" : "Beranda"}
                    </span>
                    <span className="inline-flex min-h-11 items-center rounded-full border-2 border-[#111827] bg-[#FACC15] px-4 text-sm font-extrabold text-[#111827]">
                      {isEn ? "+ Sell" : "+ Jual"}
                    </span>
                    <span className="inline-flex min-h-11 items-center px-3.5 text-sm font-bold text-[#111827]">
                      {isEn ? "Orders" : "Pesanan"}
                    </span>
                  </div>
                }
              >
                <DesktopNavLinks
                  activeOrdersCount={activeOrdersCount}
                  locale={locale}
                />
              </Suspense>

              {/* Toggle Bahasa ID / EN (desktop/tablet; di mobile tersedia di dalam Menu) */}
              <button
                id="btn-toggle-bahasa"
                type="button"
                onClick={toggleLocale}
                aria-pressed={isEn}
                aria-label={
                  isEn
                    ? "Switch language to Bahasa Indonesia (currently EN)"
                    : "Ubah bahasa ke Bahasa Inggris (saat ini ID)"
                }
                data-tooltip={isEn ? "Switch to ID" : "Ubah ke EN"}
                data-tip-pos="bottom"
                className="icon-tip hidden h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-xl border-2 border-[#111827] bg-white px-2.5 text-xs font-extrabold text-[#111827] hover:bg-[#F0FDF4] active:translate-x-[1px] active:translate-y-[1px] md:inline-flex"
              >
                <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{locale.toUpperCase()}</span>
              </button>

              {/* Toggle Dark / Light Mode (Otomatis deteksi tema perangkat) */}
              <button
                id="btn-toggle-tema"
                type="button"
                onClick={toggleTheme}
                aria-pressed={isDark}
                aria-label={
                  isDark
                    ? isEn
                      ? "Switch to light mode"
                      : "Ubah ke mode terang"
                    : isEn
                      ? "Switch to dark mode"
                      : "Ubah ke mode gelap"
                }
                data-tooltip={
                  isDark
                    ? isEn
                      ? "Light Mode"
                      : "Mode Terang"
                    : isEn
                      ? "Dark Mode"
                      : "Mode Gelap"
                }
                data-tip-pos="bottom"
                className="icon-tip hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827] hover:bg-[#F0FDF4] active:translate-x-[1px] active:translate-y-[1px] md:inline-flex"
              >
                {isDark ? (
                  <svg
                    viewBox="0 0 20 20"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="10" cy="10" r="3.8" />
                    <path
                      d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M15.7 4.3l-1.4 1.4M5.7 14.3l-1.4 1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 20 20"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      d="M15.6 12.8A6.5 6.5 0 0 1 7.2 4.4a6.5 6.5 0 1 0 8.4 8.4Z"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={() => setNotifOpen(true)}
                aria-label={
                  unreadCount > 0
                    ? `Buka notifikasi (${unreadCount} belum dibaca)`
                    : "Buka notifikasi"
                }
                data-tooltip={isEn ? "Notifications" : "Notifikasi"}
                data-tip-pos="bottom"
                className="icon-tip relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827] hover:bg-[#F0FDF4] active:translate-x-[1px] active:translate-y-[1px]"
              >
                <svg
                  viewBox="0 0 20 20"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M15 8a5 5 0 0 0-10 0c0 4-2 5.5-2 5.5h14s-2-1.5-2-5.5Z" />
                  <path d="M8.5 16.5a1.5 1.5 0 0 0 3 0" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FACC15] px-1 text-[10px] font-extrabold text-[#111827] ring-2 ring-[#111827]">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Aksi Akun Desktop/Tablet sesuai status login */}
              {isLoggedIn ? (
                <div className="hidden items-center gap-1 md:flex lg:gap-1.5">
                  <Link
                    href="/profil"
                    className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-xl border-2 border-[#111827] bg-[#15803D] px-2.5 py-2 text-xs font-bold text-white hover:bg-[#166534] active:translate-x-[1px] active:translate-y-[1px] lg:gap-1.5 lg:px-3.5 lg:text-sm"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      aria-hidden="true"
                    >
                      <circle cx="10" cy="7" r="3.2" />
                      <path d="M4 17a6 6 0 0 1 12 0" strokeLinecap="round" />
                    </svg>
                    <span>{isEn ? "KTM Profile" : "Profil KTM"}</span>
                  </Link>
                  <button
                    id="btn-navbar-logout"
                    type="button"
                    disabled={signingOut}
                    onClick={() => setConfirmLogoutOpen(true)}
                    aria-label={isEn ? "Log out of your account" : "Keluar dari akun"}
                    data-tooltip={isEn ? "Log Out" : "Keluar"}
                    data-tip-pos="bottom"
                    data-tip-align="end"
                    className="icon-tip inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#991B1B] hover:bg-[#FEF2F2] active:translate-x-[1px] active:translate-y-[1px] disabled:opacity-60"
                  >
                    <LogOut className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/masuk"
                  className="hidden min-h-11 items-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-[#111827] bg-[#15803D] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#166534] active:translate-x-[1px] active:translate-y-[1px] md:inline-flex lg:px-4 lg:text-sm"
                >
                  <svg
                    viewBox="0 0 20 20"
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 4h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-3M8 14l4-4-4-4M12 10H4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{isEn ? "Sign In" : "Masuk"}</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="menu-mobile"
                aria-label={
                  mobileMenuOpen
                    ? isEn
                      ? "Close menu"
                      : "Tutup menu"
                    : isEn
                      ? "Open menu"
                      : "Buka menu"
                }
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827] hover:bg-[#F0FDF4] active:scale-95 md:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              id="menu-mobile"
              aria-label={
                isEn ? "Secondary mobile menu" : "Menu sekunder mobile"
              }
              className="mt-2.5 flex flex-col gap-2 rounded-2xl border-2 border-[#111827] bg-[#F8FAFC] p-3 md:hidden"
            >
              {/* Status Akun & Tombol Auth Mobile */}
              {isLoggedIn ? (
                <div className="space-y-2 border-b border-[#111827]/20 pb-2.5">
                  <div className="flex items-center justify-between gap-2 px-0.5">
                    <span className="truncate text-xs font-extrabold text-[#111827]">
                      {profile.name}
                    </span>
                    <span className="shrink-0 rounded-md border border-[#111827] bg-[#DCFCE7] px-1.5 py-0.5 text-[10px] font-extrabold text-[#14532D]">
                      {profile.ktmStatus}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href="/profil"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#15803D] px-3 text-xs font-extrabold text-white hover:bg-[#166534]"
                    >
                      {isEn ? "KTM Profile" : "Profil KTM"}
                    </Link>
                    {showAdminLink && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label={isEn ? "Admin Panel" : "Panel Admin"}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#FEF9C3] text-[#111827] hover:bg-[#FACC15]"
                      >
                        <Shield className="h-4.5 w-4.5" aria-hidden="true" />
                      </Link>
                    )}
                    <button
                      type="button"
                      disabled={signingOut}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setConfirmLogoutOpen(true);
                      }}
                      aria-label={isEn ? "Log out of your account" : "Keluar dari akun"}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#991B1B] hover:bg-[#FEF2F2] disabled:opacity-60"
                    >
                      <LogOut className="h-4.5 w-4.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="border-b border-[#111827]/20 pb-2.5">
                  <Link
                    href="/masuk"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border-2 border-[#111827] bg-[#15803D] px-4 text-xs font-extrabold text-white hover:bg-[#166534]"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 4h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-3M8 14l4-4-4-4M12 10H4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{isEn ? "Sign In" : "Masuk"}</span>
                  </Link>
                </div>
              )}

              {/* Baris Ikon Utilitas Ringkas: Bahasa, Tema, Reset Otomatis */}
              <div className="flex items-center justify-between gap-2 border-b border-[#111827]/20 pb-2.5">
                <span className="text-xs font-bold text-[#475569]">
                  {isEn ? "Display" : "Tampilan"}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleLocale}
                    aria-pressed={isEn}
                    aria-label={
                      isEn
                        ? "Switch language to Bahasa Indonesia (currently EN)"
                        : "Ubah bahasa ke Bahasa Inggris (saat ini ID)"
                    }
                    className="inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-xl border-2 border-[#111827] bg-white px-2.5 text-xs font-extrabold text-[#111827] hover:bg-[#F0FDF4]"
                  >
                    <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{locale.toUpperCase()}</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-pressed={isDark}
                    aria-label={
                      isDark
                        ? isEn
                          ? "Switch to light mode"
                          : "Ubah ke mode terang"
                        : isEn
                          ? "Switch to dark mode"
                          : "Ubah ke mode gelap"
                    }
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827] hover:bg-[#F0FDF4]"
                  >
                    {isDark ? (
                      <Sun className="h-4.5 w-4.5" aria-hidden="true" />
                    ) : (
                      <Moon className="h-4.5 w-4.5" aria-hidden="true" />
                    )}
                  </button>

                  {themePreference !== "system" && (
                    <button
                      type="button"
                      onClick={resetThemeToSystem}
                      aria-label={
                        isEn
                          ? "Follow device theme automatically"
                          : "Ikuti tema perangkat otomatis"
                      }
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#15803D] hover:bg-[#F0FDF4]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setOnlySaved((prev) => !prev);
                    setMobileMenuOpen(false);
                    if (typeof window !== "undefined" && window.location.pathname !== "/") {
                      router.push("/#katalog");
                    } else {
                      document
                        .getElementById("katalog")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  aria-pressed={onlySaved}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-xl px-2.5 text-left text-sm font-semibold text-[#111827] hover:bg-white"
                >
                  <Bookmark className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>
                    {onlySaved
                      ? isEn
                        ? "Show all listings"
                        : "Tampilkan semua listing"
                      : isEn
                        ? `Saved Listings (${savedIds.length})`
                        : `Listing Disimpan (${savedIds.length})`}
                  </span>
                </button>
                <Link
                  href="/#titik-cod"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-xl px-2.5 text-sm font-semibold text-[#111827] hover:bg-white"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>{isEn ? "Campus COD Spots" : "Titik COD Kampus"}</span>
                </Link>
                {!isStandalonePwa && (
                  <button
                    id="btn-pasang-pwa"
                    type="button"
                    onClick={() => void handleInstallPwaClick()}
                    className="inline-flex min-h-11 items-center gap-2.5 rounded-xl border-2 border-[#111827] bg-[#F0FDF4] px-3 text-left text-xs font-extrabold text-[#14532D] hover:bg-[#DCFCE7]"
                  >
                    <Download className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                    <span>{isEn ? "Install App on Phone" : "Pasang Aplikasi di HP"}</span>
                  </button>
                )}
              </div>
            </nav>
          )}
        </div>
      </header>

      <div className="flex-1 pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))] md:pb-0">
        {children}
      </div>

      <footer className="site-web-footer hidden border-t-2 border-[#111827] bg-[#F8FAFC] md:block md:pb-8">
        <div className="mx-auto max-w-[1440px] space-y-8 px-4 pt-8 pb-2 sm:px-6 lg:px-10">
          <Suspense fallback={null}>
            <FooterCtaBanner locale={locale} />
          </Suspense>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <Link
                href="/"
                className="group inline-flex min-h-11 items-center gap-2.5 rounded-xl py-0.5 pr-1"
              >
                <UnilakMartLogo className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105" />
                <span className="text-base font-extrabold tracking-tight text-[#111827]">
                  unilakmart.id
                </span>
              </Link>
              <p className="max-w-md text-xs font-medium leading-relaxed text-[#334155]">
                {isEn
                  ? "Campus marketplace and student UMKM storefront at Universitas Lancang Kuning. Direct cash COD at campus spots with 0% admin fee."
                  : "Pasar kampus dan etalase UMKM sivitas Universitas Lancang Kuning. Transaksi tatap muka COD tunai di titik kampus dengan 0% biaya admin."}
              </p>
              <p className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#475569]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <span>Jl. Yos Sudarso KM 8, Rumbai, Pekanbaru • 0% Biaya Admin</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 md:col-span-4">
              <div>
                <h2 className="text-sm font-extrabold text-[#111827]">
                  {isEn ? "Explore campus" : "Jelajah kampus"}
                </h2>
                <ul className="mt-2 space-y-0.5 text-xs font-semibold text-[#334155]">
                  <li>
                    <Link
                      href="/#katalog"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#15803D] hover:underline"
                    >
                      {isEn ? "Campus Catalog" : "Katalog Kampus"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/?kat=umkm#katalog"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#15803D] hover:underline"
                    >
                      {isEn ? "Student UMKM" : "Etalase UMKM"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/?kat=gratis#katalog"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#15803D] hover:underline"
                    >
                      {isEn ? "Free Items Rp0" : "Barang Berbagi Rp0"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#titik-cod"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#15803D] hover:underline"
                    >
                      {isEn ? "Campus COD Spots" : "Titik COD Kampus"}
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-extrabold text-[#111827]">
                  {isEn ? "Services & account" : "Layanan & akun"}
                </h2>
                <ul className="mt-2 space-y-0.5 text-xs font-semibold text-[#334155]">
                  <li>
                    <Link
                      href="/jual"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#15803D] hover:underline"
                    >
                      {isEn ? "+ Create Listing" : "+ Pasang Listing"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/pesanan"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#15803D] hover:underline"
                    >
                      {isEn ? "COD Orders" : "Pesanan COD"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/profil"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#15803D] hover:underline"
                    >
                      {isEn ? "Profile & KTM" : "Profil & KTM"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/masuk"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:text-[#15803D] hover:underline"
                    >
                      {isEn ? "Sign In / Register" : "Masuk / Daftar"}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-2.5 rounded-2xl border-2 border-[#111827] bg-white p-4 md:col-span-3">
              <h2 className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14532D]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <span>
                  {isEn
                    ? "Privacy & Campus Rules (UU PDP)"
                    : "Privasi & Aturan Kampus (UU PDP)"}
                </span>
              </h2>
              <ul className="list-disc space-y-1.5 pl-4 text-xs font-medium leading-relaxed text-[#334155]">
                <li>
                  {isEn
                    ? "Verified active Unilak students only (1 NIM, 1 Account)."
                    : "Khusus mahasiswa aktif Unilak Terverifikasi KTM (1 NIM, 1 Akun)."}
                </li>
                <li>
                  {isEn
                    ? "WhatsApp stays hidden until COD order is Scheduled."
                    : "Nomor WhatsApp dirahasiakan hingga pesanan Dijadwalkan."}
                </li>
                <li>
                  {isEn
                    ? "No illegal goods, vapes/cigarettes, or assignment services."
                    : "Dilarang menjual barang ilegal, rokok/vape, atau joki tugas."}
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#111827]/15 pt-4 text-xs font-semibold text-[#475569]">
            <p>
              {isEn
                ? "© 2026 UnilakMart • Universitas Lancang Kuning Pekanbaru."
                : "© 2026 UnilakMart • Universitas Lancang Kuning Pekanbaru."}
            </p>
            <div className="flex items-center gap-3">
              {showAdminLink && (
                <Link
                  href="/admin"
                  className="inline-flex min-h-11 items-center underline hover:text-[#111827]"
                >
                  {isEn
                    ? "Admin Moderation Panel"
                    : "Panel Moderasi Admin"}
                </Link>
              )}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label={isEn ? "Back to top" : "Kembali ke atas"}
                data-tooltip={isEn ? "Back to top" : "Kembali ke atas"}
                data-tip-align="end"
                className="icon-tip inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#DCFCE7] active:translate-y-0"
              >
                <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        <MobileBottomNav
          activeOrdersCount={activeOrdersCount}
          isLoggedIn={isLoggedIn}
          locale={locale}
        />
      </Suspense>

      <ModalDialog
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        titleId="judul-modal-notifikasi"
        maxWidthClass="max-w-lg"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="judul-modal-notifikasi" className="text-lg font-extrabold text-[#111827]">
              {isEn
                ? "Order & Account Notifications"
                : "Notifikasi Pesanan & Akun"}
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[#475569]">
              {isEn ? `${unreadCount} unread` : `${unreadCount} belum dibaca`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNotifOpen(false)}
            aria-label={isEn ? "Close notifications dialog" : "Tutup dialog notifikasi"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#F8FAFC] text-[#111827] hover:bg-[#E2E8F0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {unreadCount > 0 && (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => {
                markAllNotificationsRead();
                showToast(
                  isEn
                    ? "All notifications marked as read."
                    : "Semua notifikasi ditandai sudah dibaca."
                );
              }}
              className="min-h-11 rounded-xl border border-[#111827]/35 bg-[#F0FDF4] px-3 py-1.5 text-xs font-bold text-[#14532D] hover:bg-[#DCFCE7]"
            >
              {isEn ? "Mark All Read" : "Tandai Semua Dibaca"}
            </button>
          </div>
        )}

        {!isLoggedIn ? (
          <div className="mt-4 space-y-3 rounded-2xl border-2 border-[#111827] bg-[#F8FAFC] p-5 text-center">
            <p className="text-sm font-extrabold text-[#111827]">
              {isEn
                ? "Sign in to view your notifications"
                : "Masuk untuk melihat notifikasi Anda"}
            </p>
            <p className="text-xs font-medium text-[#334155]">
              {isEn
                ? "Updates on KTM verification and campus COD orders will appear here once you sign in."
                : "Kabar status verifikasi KTM dan pesanan COD kampus Anda akan muncul di sini setelah masuk."}
            </p>
            <div className="pt-1">
              <Link
                href="/masuk"
                onClick={() => setNotifOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#15803D] px-5 text-xs font-extrabold text-white hover:bg-[#166534]"
              >
                {isEn ? "Sign In" : "Masuk"}
              </Link>
            </div>
          </div>
        ) : visibleNotifications.length === 0 ? (
          <div className="mt-4 rounded-2xl border-2 border-[#111827] bg-[#F8FAFC] p-5 text-center">
            <p className="text-sm font-bold text-[#111827]">
              {isEn ? "No new notifications" : "Belum ada notifikasi baru"}
            </p>
            <p className="mt-1 text-xs font-medium text-[#334155]">
              {isEn
                ? "Updates on your KTM status and COD orders will appear here."
                : "Kabar status KTM dan transaksi COD Anda akan muncul di sini."}
            </p>
          </div>
        ) : (
          <ul className="mt-3 max-h-[55vh] space-y-2.5 overflow-y-auto pr-1">
            {visibleNotifications.map((notif) => (
              <li
                key={notif.id}
                className={`rounded-2xl border-2 border-[#111827] p-3.5 ${
                  notif.read ? "bg-white" : "bg-[#FEF9C3]"
                }`}
              >
                <p className="text-sm font-extrabold text-[#111827]">{notif.title}</p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[#334155]">
                  {notif.message}
                </p>
                <p className="mt-1.5 text-[11px] font-bold text-[#475569]">
                  {notif.timestamp} •{" "}
                  {notif.read
                    ? isEn
                      ? "Read"
                      : "Sudah dibaca"
                    : isEn
                      ? "Unread"
                      : "Belum dibaca"}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <Link
                    href={notif.href}
                    onClick={() => {
                      markNotificationRead(notif.id);
                      setNotifOpen(false);
                    }}
                    className="inline-flex min-h-11 items-center rounded-full border-2 border-[#111827] bg-[#15803D] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#166534]"
                  >
                    {isEn ? "Open Related Page" : "Buka Halaman Terkait"}
                  </Link>
                  {!notif.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(notif.id)}
                      className="inline-flex min-h-11 items-center rounded-xl border-2 border-[#111827] bg-white px-3 py-1.5 text-xs font-bold text-[#111827]"
                    >
                      {isEn ? "Mark Read" : "Tandai Dibaca"}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </ModalDialog>

      <ModalDialog
        id="modal-panduan-pwa"
        open={installGuideOpen}
        onClose={() => setInstallGuideOpen(false)}
        titleId="judul-modal-pwa"
        maxWidthClass="max-w-md"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <UnilakMartLogo className="h-10 w-10 shrink-0" />
            <div>
              <h2 id="judul-modal-pwa" className="text-base font-extrabold text-[#111827]">
                {isEn ? "Install UnilakMart on Your Phone" : "Pasang UnilakMart di HP"}
              </h2>
              <p className="text-xs font-medium text-[#475569]">
                {isEn
                  ? "Open the campus market faster right from your home screen."
                  : "Buka pasar kampus lebih cepat langsung dari layar utama HP."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setInstallGuideOpen(false)}
            aria-label={isEn ? "Close install guide" : "Tutup panduan pasang aplikasi"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#F8FAFC] text-[#111827] hover:bg-[#E2E8F0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-4 space-y-2.5 rounded-2xl border-2 border-[#111827] bg-[#F0FDF4] p-4 text-xs font-semibold leading-relaxed text-[#111827]">
          {isIOSDevice ? (
            <>
              <li>
                <span className="font-extrabold text-[#14532D]">1. </span>
                {isEn
                  ? "Tap the Share icon in the Safari toolbar."
                  : "Ketuk ikon Bagikan (Share) di bilah bawah Safari."}
              </li>
              <li>
                <span className="font-extrabold text-[#14532D]">2. </span>
                {isEn
                  ? 'Select "Add to Home Screen", then tap "Add".'
                  : 'Pilih "Tambah ke Layar Utama", lalu ketuk "Tambah".'}
              </li>
            </>
          ) : (
            <>
              <li>
                <span className="font-extrabold text-[#14532D]">1. </span>
                {isEn
                  ? "Open your browser menu (three dots in the top-right corner)."
                  : "Buka menu browser (ikon titik tiga di pojok kanan atas)."}
              </li>
              <li>
                <span className="font-extrabold text-[#14532D]">2. </span>
                {isEn
                  ? 'Tap "Install app" or "Add to Home screen", then confirm.'
                  : 'Pilih "Instal aplikasi" atau "Tambahkan ke layar utama", lalu konfirmasi.'}
              </li>
            </>
          )}
        </ol>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => setInstallGuideOpen(false)}
            className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-5 text-xs font-extrabold text-white hover:bg-[#166534]"
          >
            {isEn ? "Got It" : "Mengerti"}
          </button>
        </div>
      </ModalDialog>

      <ConfirmDialog
        id="dialog-konfirmasi-keluar"
        open={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        onConfirm={handleHeaderSignOut}
        busy={signingOut}
        title={isEn ? "Sign out of UnilakMart?" : "Keluar dari UnilakMart?"}
        description={
          isEn
            ? "You will need to sign in again with your NIM or email to post listings, manage COD orders, or view your profile."
            : "Anda perlu masuk kembali memakai NIM atau email untuk memasang listing, mengelola pesanan COD, atau membuka profil."
        }
        detail={`${profile.name} (${profile.email})`}
        confirmLabel={isEn ? "Yes, Sign Out" : "Ya, Keluar"}
        cancelLabel={isEn ? "Cancel" : "Batal"}
        busyLabel={isEn ? "Signing out..." : "Keluar..."}
        tone="danger"
      />

      {showBackToTop && (
        <button
          id="btn-floating-top"
          type="button"
          onClick={() => {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
          }}
          aria-label={isEn ? "Back to top" : "Kembali ke atas"}
          data-tooltip={isEn ? "Back to top" : "Ke atas"}
          data-tip-align="end"
          className={`icon-tip fixed right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white text-[#111827] shadow-[3px_3px_0px_#111827] hover:bg-[#F0FDF4] active:translate-x-[1px] active:translate-y-[1px] md:right-6 ${
            toastMessage ? "bottom-36 md:bottom-20" : "bottom-24 md:bottom-6"
          }`}
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="toast-enter pointer-events-none fixed right-4 bottom-20 z-50 max-w-xs rounded-2xl border-2 border-[#111827] bg-[#15803D] px-4 py-2.5 text-xs font-extrabold text-white shadow-[3px_3px_0px_#111827] md:bottom-6"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
