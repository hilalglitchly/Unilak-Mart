"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { IllustrationType } from "@/lib/preview-data";

export function ProductIllustration({
  type,
  className = "h-28 w-40",
}: {
  type: IllustrationType;
  className?: string;
}) {
  switch (type) {
    case "bag":
      return (
        <svg
          viewBox="0 0 200 130"
          className={className}
          role="img"
          aria-label="Ilustrasi kartun tas lipat dan modul"
        >
          <rect
            x="34"
            y="26"
            width="132"
            height="84"
            rx="16"
            fill="#15803D"
            stroke="#111827"
            strokeWidth="4"
            className="svg-stroke-edge"
          />
          <rect
            x="30"
            y="22"
            width="132"
            height="84"
            rx="16"
            fill="#15803D"
            stroke="#111827"
            strokeWidth="3.5"
            className="svg-stroke-edge"
          />
          <rect
            x="48"
            y="38"
            width="96"
            height="28"
            rx="8"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="3"
          />
          <rect
            x="82"
            y="58"
            width="28"
            height="12"
            rx="4"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="2.5"
          />
        </svg>
      );
    case "sneaker":
      return (
        <svg
          viewBox="0 0 220 130"
          className={className}
          role="img"
          aria-label="Ilustrasi kartun sepatu kampus"
        >
          <path
            d="M34 86 L44 38 L102 38 L142 64 L184 68 C196 70 198 86 190 86 Z"
            fill="#111827"
            stroke="#111827"
            strokeWidth="3.5"
            className="svg-dark-shape"
          />
          <rect
            x="58"
            y="58"
            width="64"
            height="16"
            rx="6"
            fill="#15803D"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <rect
            x="30"
            y="84"
            width="168"
            height="18"
            rx="9"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            className="svg-stroke-edge"
          />
          <circle cx="52" cy="50" r="5" fill="#FACC15" />
        </svg>
      );
    case "headphone":
      return (
        <svg
          viewBox="0 0 200 130"
          className={className}
          role="img"
          aria-label="Ilustrasi kartun headphone belajar"
        >
          <path
            d="M52 84 A48 46 0 0 1 148 84"
            fill="none"
            stroke="#111827"
            strokeWidth="10"
            strokeLinecap="round"
            className="svg-stroke-edge"
          />
          <rect
            x="36"
            y="62"
            width="34"
            height="52"
            rx="16"
            fill="#111827"
            stroke="#FFFFFF"
            strokeWidth="3"
            className="svg-dark-shape"
          />
          <rect
            x="130"
            y="62"
            width="34"
            height="52"
            rx="16"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="3"
            className="svg-stroke-edge"
          />
        </svg>
      );
    case "hat":
      return (
        <svg
          viewBox="0 0 220 130"
          className={className}
          role="img"
          aria-label="Ilustrasi kartun bucket hat praktikum"
        >
          <ellipse
            cx="110"
            cy="96"
            rx="78"
            ry="18"
            fill="#111827"
            stroke="#111827"
            strokeWidth="3"
            className="svg-dark-shape"
          />
          <path
            d="M64 34 L156 34 L172 92 L48 92 Z"
            fill="#111827"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            className="svg-dark-shape"
          />
          <rect
            x="56"
            y="72"
            width="108"
            height="14"
            rx="4"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="2.5"
          />
        </svg>
      );
    case "volleyball":
      return (
        <svg
          viewBox="0 0 200 130"
          className={className}
          role="img"
          aria-label="Ilustrasi kartun bola voli UKM"
        >
          <circle cx="104" cy="68" r="46" fill="#111827" className="svg-dark-shadow" />
          <circle
            cx="100"
            cy="64"
            r="46"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="3.5"
            className="svg-stroke-edge"
          />
          <path d="M58 64 Q100 38 142 64 Q100 90 58 64 Z" fill="#111827" />
          <rect
            x="76"
            y="34"
            width="48"
            height="18"
            rx="8"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="2.5"
          />
        </svg>
      );
    case "umkm-coffee":
      return (
        <svg
          viewBox="0 0 200 130"
          className={className}
          role="img"
          aria-label="Ilustrasi kartun paket kuliner UMKM"
        >
          <rect
            x="68"
            y="18"
            width="64"
            height="36"
            rx="16"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="7"
            className="svg-stroke-edge"
          />
          <circle cx="104" cy="80" r="38" fill="#15803D" />
          <circle
            cx="100"
            cy="76"
            r="38"
            fill="#111827"
            stroke="#111827"
            strokeWidth="3.5"
            className="svg-dark-shape"
          />
          <text
            x="100"
            y="81"
            textAnchor="middle"
            fill="#FACC15"
            fontSize="14"
            fontWeight="bold"
          >
            UMKM
          </text>
        </svg>
      );
  }
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.01 6.495 2.01 12.02c0 1.765.462 3.487 1.339 5.004L2 22l5.107-1.339a9.98 9.98 0 0 0 4.924 1.298h.004c5.524 0 10.02-4.496 10.02-10.02C22.055 6.415 17.556 2 12.031 2Zm5.826 14.178c-.246.693-1.448 1.326-1.999 1.407-.508.075-1.168.107-1.884-.12-.436-.139-.995-.324-1.714-.635-3.016-1.302-4.985-4.337-5.136-4.538-.15-.201-1.226-1.63-1.226-3.11 0-1.48.775-2.208 1.05-2.509.276-.301.601-.376.802-.376.2 0 .401.002.576.01.185.009.433-.07.677.517.251.602.852 2.083.927 2.234.075.151.126.326.025.527-.1.201-.15.326-.301.502-.15.176-.317.392-.452.527-.15.15-.307.313-.132.614.176.301.781 1.288 1.677 2.087 1.152 1.028 2.124 1.347 2.425 1.497.301.151.477.126.652-.075.176-.201.752-.878.953-1.179.201-.301.401-.251.677-.151.276.101 1.756.828 2.057.979.301.15.502.226.577.351.075.125.075.727-.171 1.42Z" />
    </svg>
  );
}

export function ModalDialog({
  open,
  onClose,
  titleId,
  describedById,
  preventDismiss = false,
  children,
  maxWidthClass = "max-w-md",
  variant = "modal",
  id,
}: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  describedById?: string;
  preventDismiss?: boolean;
  children: ReactNode;
  maxWidthClass?: string;
  variant?: "modal" | "drawer";
  id?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    const handleCancel = (e: Event) => {
      if (preventDismiss) {
        e.preventDefault();
      }
    };
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);

    // Fallback light-dismiss hanya bila browser belum mendukung dialog[closedby] (seperti Safari)
    const supportsClosedBy = "closedBy" in HTMLDialogElement.prototype;
    if (supportsClosedBy) {
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("cancel", handleCancel);
      };
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = !preventDismiss && isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!preventDismiss && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose, preventDismiss]);

  const dialogClass =
    variant === "drawer"
      ? "filter-drawer fixed inset-x-0 bottom-0 top-auto m-0 max-h-[85svh] w-full max-w-none overflow-y-auto rounded-t-3xl border-t-[3px] border-x-[3px] border-b-0 border-[#111827] bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] text-[#111827] shadow-[0_-6px_24px_rgba(17,24,39,0.22)] backdrop:bg-[#111827]/60"
      : `m-auto w-[calc(100%-2rem)] ${maxWidthClass} rounded-3xl border-[3px] border-[#111827] bg-white p-5 text-[#111827] shadow-[6px_6px_0px_#111827] backdrop:bg-[#111827]/60 sm:p-6`;

  return (
    <dialog
      id={id}
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={describedById}
      {...({ closedby: preventDismiss ? "none" : "any" } as Record<string, string>)}
      className={dialogClass}
    >
      {children}
    </dialog>
  );
}

