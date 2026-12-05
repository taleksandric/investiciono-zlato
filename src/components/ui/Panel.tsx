import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
export function Panel({
  title,
  onClose,
  children,
  wide = false,
  count,
  returnFocus,
  navigation = false,
  compact = false,
  consultation = false,
  filtering = false,
  fullscreen = false,
  sheet = false,
}: {
  /** Below `sm`, open as a bottom sheet with handle, dark header and swipe-down dismissal. */
  sheet?: boolean;
  filtering?: boolean;
  fullscreen?: boolean;
  consultation?: boolean;
  navigation?: boolean;
  compact?: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
  count?: number;
  returnFocus?: HTMLElement | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [closing, setClosing] = useState(false);
  const drag = useRef<{ y: number; dy: number } | null>(null);
  const mobileSheet = () =>
    sheet && window.matchMedia("(max-width: 639.98px)").matches;
  const finish = useRef(onClose);
  finish.current = onClose;
  useEffect(() => {
    const el = dialog.current!;
    const previous = returnFocus ?? (document.activeElement as HTMLElement);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.showModal();
    el.querySelector<HTMLInputElement>("input[type=search]")?.focus();
    return () => {
      clearTimeout(timer.current);
      el.close();
      document.body.style.overflow = overflow;
      if (previous?.isConnected) previous.focus();
    };
  }, [returnFocus]);
  useEffect(() => {
    dialog.current
      ?.querySelector<HTMLButtonElement>("button[aria-label=Zatvori]")
      ?.focus();
  }, [title]);
  const close = () => {
    if (closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish.current();
      return;
    }
    setClosing(true);
    timer.current = setTimeout(() => finish.current(), 280);
  };
  return (
    <dialog
      ref={dialog}
      aria-label={title}
      data-closing={closing}
      data-quick={compact}
      data-consultation={consultation}
      data-side={navigation ? "left" : "right"}
      data-sheet={sheet}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const items = [
          ...e.currentTarget.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex="0"]',
          ),
        ].filter((el) => el.getClientRects().length > 0);
        const first = items[0],
          last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className={`commerce-panel fixed inset-y-0 ${navigation ? "left-0 right-auto" : "right-0 left-auto"} m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 ${navigation ? "text-ivory" : "text-espresso"} backdrop:bg-vault/65 ${sheet ? "max-sm:bottom-0 max-sm:top-auto max-sm:h-auto max-sm:max-h-[88dvh] max-sm:overflow-hidden max-sm:rounded-t-[14px]" : ""} ${fullscreen ? "sm:max-w-none" : filtering ? "sm:max-w-[480px]" : wide ? "md:max-w-3xl" : compact ? "sm:max-w-[580px]" : "sm:max-w-[520px]"}`}
    >
      <div
        className={`flex min-h-full flex-col px-6 pt-5 md:px-9 md:pt-7 ${compact ? "h-full" : "pb-6 md:pb-8"} ${navigation ? "bg-vault" : "bg-porcelain"} ${sheet ? "max-sm:h-auto max-sm:max-h-[88dvh] max-sm:min-h-0 max-sm:px-0 max-sm:pb-0 max-sm:pt-0" : ""}`}
      >
        <div
          onPointerDown={(e) => {
            if (!mobileSheet() || (e.target as HTMLElement).closest("button"))
              return;
            drag.current = { y: e.clientY, dy: 0 };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            drag.current.dy = Math.max(0, e.clientY - drag.current.y);
            dialog.current!.style.translate = `0 ${drag.current.dy}px`;
          }}
          onPointerUp={() => {
            if (!drag.current) return;
            const dismiss = drag.current.dy > 90;
            drag.current = null;
            if (dismiss) close();
            else dialog.current!.style.translate = "";
          }}
          onPointerCancel={() => {
            drag.current = null;
            dialog.current!.style.translate = "";
          }}
          className={`mb-4 shrink-0 flex items-center justify-between gap-4 border-b border-gold/20 pb-5 ${sheet ? "relative max-sm:mb-0 max-sm:touch-none max-sm:border-b-0 max-sm:bg-espresso max-sm:px-5 max-sm:pb-4 max-sm:pt-6 max-sm:text-ivory" : ""}`}
        >
          {sheet && (
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-ivory/35 sm:hidden"
            />
          )}
          {navigation && (
            <img
              src="/images/logo-original.png"
              alt="Zlatni Standard"
              className="w-28 h-auto"
            />
          )}
          <h2
            className={
              navigation
                ? "sr-only"
                : consultation
                  ? "font-editorial text-[34px] leading-[1.05] sm:text-[38px]"
                  : compact
                    ? `text-sm uppercase tracking-wider ${sheet ? "max-sm:text-lg max-sm:font-medium max-sm:normal-case max-sm:tracking-normal" : ""}`
                    : "flex items-baseline gap-3 font-editorial text-[38px]"
            }
          >
            {title}
            {count !== undefined && (
              <span className="font-sans text-sm text-espresso/55">
                ({count})
              </span>
            )}
          </h2>
          <button
            className={`icon-button -mr-2 ${sheet ? "max-sm:mr-0 max-sm:rounded-full max-sm:bg-ivory/10 max-sm:transition-colors max-sm:hover:bg-ivory/20" : ""}`}
            onClick={close}
            aria-label="Zatvori"
          >
            <X size={21} strokeWidth={1.3} />
          </button>
        </div>
        {sheet ? (
          <div className="flex min-h-0 flex-1 flex-col max-sm:bg-ivory max-sm:px-4 max-sm:pt-4">
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </dialog>
  );
}
