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
}: {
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
      className={`commerce-panel fixed inset-y-0 ${navigation ? "left-0 right-auto" : "right-0 left-auto"} m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 ${navigation ? "text-ivory" : "text-espresso"} backdrop:bg-vault/65 ${fullscreen ? "sm:max-w-none" : filtering ? "sm:max-w-[480px]" : wide ? "md:max-w-3xl" : compact ? "sm:max-w-[580px]" : "sm:max-w-[520px]"}`}
    >
      <div
        className={`flex min-h-full flex-col px-6 pt-5 md:px-9 md:pt-7 ${compact ? "h-full" : "pb-6 md:pb-8"} ${navigation ? "bg-vault" : "bg-porcelain"}`}
      >
        <div className="mb-4 shrink-0 flex items-center justify-between gap-4 border-b border-gold/20 pb-5">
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
                    ? "text-sm uppercase tracking-wider"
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
            className="icon-button -mr-2"
            onClick={close}
            aria-label="Zatvori"
          >
            <X size={21} strokeWidth={1.3} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
