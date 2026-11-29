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
}: {
  navigation?: boolean;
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
      data-side={navigation ? "left" : "right"}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className={`commerce-panel fixed inset-y-0 ${navigation ? "left-0 right-auto" : "right-0 left-auto"} m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 ${navigation ? "text-ivory" : "text-espresso"} backdrop:bg-vault/65 ${wide ? "md:max-w-3xl" : "sm:max-w-[520px]"}`}
    >
      <div
        className={`flex min-h-full flex-col px-6 pb-6 pt-5 md:px-9 md:pb-8 md:pt-7 ${navigation ? "bg-vault" : "bg-porcelain"}`}
      >
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-gold/20 pb-5">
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
