import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
export function Panel({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    const previous = document.activeElement as HTMLElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.showModal();
    el.querySelector<HTMLInputElement>("input[type=search]")?.focus();
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full bg-transparent p-0 text-espresso backdrop:bg-vault/65 ${wide ? "md:max-w-3xl" : "sm:max-w-lg"}`}
    >
      <div className="flex min-h-full flex-col bg-porcelain px-6 py-6 md:px-10 md:py-8">
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-gold/25 pb-5">
          <h2 className="font-editorial text-4xl">{title}</h2>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Zatvori"
          >
            <X size={23} strokeWidth={1.3} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
