"use client";

import { CheckCircle2, ImagePlus, Upload } from "lucide-react";
import type { ChangeEvent } from "react";

export function FilePickerField({
  id,
  label,
  buttonLabel,
  statusText,
  hint,
  accept = "image/*",
  multiple = false,
  disabled = false,
  hasSelection = false,
  onChange,
}: {
  id: string;
  label: string;
  buttonLabel: string;
  statusText: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  hasSelection?: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const PickerIcon = multiple ? ImagePlus : Upload;

  return (
    <div className="space-y-1.5">
      <label
        id={labelId}
        htmlFor={id}
        className="block text-xs font-extrabold text-[#111827]"
      >
        {label}
      </label>
      <label
        htmlFor={id}
        aria-disabled={disabled ? "true" : undefined}
        className={`file-picker-shell group flex min-h-13 w-full items-center gap-3 rounded-xl border-2 px-2.5 py-2 transition-colors ${
          disabled
            ? "cursor-not-allowed border-dashed border-[#111827]/40 bg-[#F8FAFC] opacity-70"
            : hasSelection
              ? "cursor-pointer border-solid border-[#15803D] bg-[#F0FDF4] hover:bg-[#DCFCE7]"
              : "cursor-pointer border-dashed border-[#111827] bg-[#F8FAFC] hover:border-solid hover:bg-[#F0FDF4]"
        }`}
      >
        <input
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={onChange}
          aria-labelledby={labelId}
          aria-describedby={hint ? hintId : undefined}
          className="sr-only"
        />
        <span
          aria-hidden="true"
          className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border-2 border-[#111827] px-3 py-1.5 text-xs font-extrabold transition-colors ${
            disabled
              ? "bg-[#E2E8F0] text-[#334155]"
              : "bg-[#15803D] text-white group-hover:bg-[#166534]"
          }`}
        >
          <PickerIcon className="h-4 w-4 shrink-0" />
          <span>{buttonLabel}</span>
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span
            className={`flex items-center gap-1.5 text-xs font-bold sm:text-sm ${
              hasSelection ? "text-[#14532D]" : "text-[#111827]"
            }`}
          >
            {hasSelection && (
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[#15803D]"
                aria-hidden="true"
              />
            )}
            <span className="truncate">{statusText}</span>
          </span>
          {hint && (
            <span
              id={hintId}
              className="mt-0.5 block truncate text-[11px] font-medium text-[#475569]"
            >
              {hint}
            </span>
          )}
        </span>
      </label>
    </div>
  );
}
