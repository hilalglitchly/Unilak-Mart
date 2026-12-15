"use client";

import { AlertTriangle, CheckCircle2, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { ModalDialog } from "@/components/CartoonVisuals";

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  detail,
  confirmLabel,
  cancelLabel = "Batal",
  busyLabel = "Memproses...",
  tone = "danger",
  busy = false,
  id,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  detail?: string;
  confirmLabel: string;
  cancelLabel?: string;
  busyLabel?: string;
  tone?: "danger" | "primary";
  busy?: boolean;
  id?: string;
}) {
  const reactId = useId();
  const titleId = `${id ?? reactId}-title`;
  const descId = `${id ?? reactId}-desc`;
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  // Fokus awal selalu ke aksi aman (Batal) tiap dialog dibuka ulang
  useEffect(() => {
    if (open) {
      cancelBtnRef.current?.focus();
    }
  }, [open]);

  const handleClose = () => {
    if (busy) return;
    onClose();
  };

  return (
    <ModalDialog
      id={id}
      open={open}
      onClose={handleClose}
      titleId={titleId}
      describedById={descId}
      preventDismiss={busy}
      maxWidthClass="max-w-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              tone === "danger"
                ? "border-[#991B1B]/60 bg-[#FEF2F2] text-[#991B1B]"
                : "border-[#15803D] bg-[#F0FDF4] text-[#15803D]"
            }`}
          >
            {tone === "danger" ? (
              <AlertTriangle className="h-5 w-5" />
            ) : (
              <CheckCircle2 className="h-5 w-5" />
            )}
          </span>
          <h1
            id={titleId}
            className="pt-1 text-base font-extrabold leading-snug text-[#111827] sm:text-lg"
          >
            {title}
          </h1>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={handleClose}
          aria-label={cancelLabel}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111827] bg-[#F8FAFC] text-[#111827] hover:bg-[#F0FDF4] disabled:opacity-50"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <p
        id={descId}
        className="mt-3 text-xs font-medium leading-relaxed text-[#334155] sm:text-sm"
      >
        {description}
      </p>

      {detail && (
        <div className="mt-3 rounded-xl border border-[#111827]/25 bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#111827]">
          {detail}
        </div>
      )}

      <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
        <button
          ref={cancelBtnRef}
          type="button"
          disabled={busy}
          onClick={handleClose}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#111827] bg-white px-4 py-2 text-xs font-bold text-[#111827] hover:bg-[#F8FAFC] disabled:opacity-50 sm:text-sm"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void onConfirm()}
          className={`inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#111827] px-5 py-2 text-xs font-extrabold text-white shadow-[2px_2px_0px_#111827] disabled:opacity-60 sm:text-sm ${
            tone === "danger"
              ? "bg-[#991B1B] hover:bg-[#7F1D1D]"
              : "bg-[#15803D] hover:bg-[#166534]"
          }`}
        >
          {busy ? busyLabel : confirmLabel}
        </button>
      </div>
    </ModalDialog>
  );
}
