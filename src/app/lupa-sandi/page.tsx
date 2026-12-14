"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useRef, useState } from "react";
import { resetPasswordAction } from "@/app/masuk/actions";
import { AuthSplitShell } from "@/components/AuthSplitShell";
import { useMarketplace } from "@/components/MarketplaceProvider";

export default function LupaSandiPage() {
  const { locale } = useMarketplace();
  const isEn = locale === "en";

  const [submitting, setSubmitting] = useState(false);
  const [resetIdentifier, setResetIdentifier] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const resetIdRef = useRef<HTMLInputElement>(null);

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(false);
    if (!resetIdentifier.trim()) {
      setResetError(
        isEn
          ? "Enter your NIM or account email first."
          : "Masukkan NIM atau email akun Anda terlebih dahulu."
      );
      resetIdRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await resetPasswordAction({ identifier: resetIdentifier });
      if (!res.ok) {
        setResetError(
          res.error ??
            (isEn ? "Failed to process recovery request." : "Gagal memproses pemulihan.")
        );
        resetIdRef.current?.focus();
        return;
      }
      setResetError("");
      setResetSent(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthSplitShell
      variant="lupa-sandi"
      title={isEn ? "Reset Password" : "Atur Ulang Kata Sandi"}
      subtitle={
        isEn
          ? "Enter your registered NIM or email to receive a password recovery link in your inbox."
          : "Masukkan NIM atau email terdaftar untuk menerima tautan pemulihan kata sandi di kotak masuk Anda."
      }
      footerPrompt={isEn ? "Remember your password?" : "Sudah ingat kata sandi Anda?"}
      footerLinkLabel={isEn ? "Back to Sign In" : "Kembali ke Masuk"}
      footerLinkHref="/masuk"
    >
      <form
        method="post"
        onSubmit={handleResetSubmit}
        className="min-w-0 space-y-4"
        noValidate
      >
        <div>
          <label
            htmlFor="reset-identifier"
            className="block text-xs font-extrabold text-[#111827]"
          >
            {isEn ? "Registered NIM or Email" : "NIM atau Email Terdaftar"}{" "}
            <span aria-hidden="true">*</span>
          </label>
          <input
            ref={resetIdRef}
            id="reset-identifier"
            name="reset_identifier"
            type="text"
            autoComplete="username"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            aria-invalid={Boolean(resetError)}
            value={resetIdentifier}
            onChange={(e) => {
              setResetIdentifier(e.target.value);
              setResetError("");
            }}
            placeholder={
              isEn ? "Example: 2355201045 or email" : "Contoh: 2355201045 atau email"
            }
            className="mt-1 min-h-11 w-full min-w-0 rounded-xl border-2 border-[#111827] bg-white px-3 text-base font-medium text-[#111827] sm:text-sm"
          />
        </div>

        {resetError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-[#991B1B] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{resetError}</span>
          </div>
        )}

        {resetSent && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-xl border border-[#15803D] bg-[#F0FDF4] px-3.5 py-2.5 text-xs font-semibold text-[#14532D]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
            <span>
              {isEn
                ? "If the NIM or email matches an active account, a reset link has been sent to your inbox."
                : "Jika NIM atau email cocok dengan akun aktif, tautan atur ulang sudah dikirim ke email Anda."}
            </span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full border-2 border-[#111827] bg-[#15803D] px-5 py-2.5 text-sm font-extrabold text-white shadow-[2px_2px_0px_#111827] hover:bg-[#166534] active:translate-x-[1px] active:translate-y-[1px] disabled:opacity-60"
        >
          {submitting
            ? isEn
              ? "Sending..."
              : "Mengirim..."
            : isEn
              ? "Send Reset Link"
              : "Kirim Tautan Atur Ulang"}
        </button>
      </form>
    </AuthSplitShell>
  );
}
