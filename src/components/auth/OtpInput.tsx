import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  hasError?: boolean;
}

/**
 * Six one-digit boxes that behave like one field: typing moves forward,
 * Backspace moves back, pasting a code fills every box, and phones can
 * auto-fill the code from an SMS or email.
 */
export function OtpInput({
  value,
  onChange,
  length = 6,
  disabled,
  hasError,
}: OtpInputProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");

  const focusBox = (i: number) =>
    refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();

  const setFrom = (index: number, incoming: string) => {
    const clean = incoming.replace(/\D/g, "");
    if (!clean) return;
    const next = value.slice(0, index).padEnd(index, " ") + clean;
    onChange(next.replace(/ /g, "").slice(0, length));
    focusBox(index + clean.length);
  };

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (digits[i]) {
        onChange(value.slice(0, i) + value.slice(i + 1));
      } else if (i > 0) {
        onChange(value.slice(0, i - 1) + value.slice(i));
        focusBox(i - 1);
      }
    } else if (e.key === "ArrowLeft") {
      focusBox(i - 1);
    } else if (e.key === "ArrowRight") {
      focusBox(i + 1);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;
    onChange(pasted);
    focusBox(pasted.length);
  };

  return (
    <div
      role="group"
      aria-label={`${length}-digit verification code`}
      className="flex w-full justify-center gap-2 sm:gap-3"
    >
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={digit}
          onChange={(e) => setFrom(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1} of ${length}`}
          aria-invalid={hasError || undefined}
          disabled={disabled}
          className={cn(
            "h-12 min-w-0 max-w-12 flex-1 rounded-control border bg-white text-center text-xl font-semibold text-ink sm:h-14 sm:max-w-14",
            hasError ? "border-danger" : "border-line",
            "disabled:bg-surface",
          )}
        />
      ))}
    </div>
  );
}
