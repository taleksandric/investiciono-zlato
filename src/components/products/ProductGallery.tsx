import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "../../data/products";
export function ProductGallery({ product: p }: { product: Product }) {
  const images = p.images ?? [p.image];
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const move = (n: number) =>
    setIndex((i) => (i + n + images.length) % images.length);
  return (
    <div
      className="quick-reveal"
      onKeyDown={(e) => {
        if (images.length > 1 && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div
        className="relative h-[230px] bg-ivory/50 sm:h-[280px]"
        onTouchStart={(e) => {
          start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (start.current) {
            const dx = e.changedTouches[0].clientX - start.current.x,
              dy = e.changedTouches[0].clientY - start.current.y;
            if (
              images.length > 1 &&
              Math.abs(dx) > 45 &&
              Math.abs(dx) > Math.abs(dy)
            )
              move(dx > 0 ? -1 : 1);
            start.current = null;
          }
        }}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${p.name} — fotografija ${i + 1}`}
            aria-hidden={i !== index}
            width={400}
            height={400}
            className={`absolute inset-0 h-full w-full object-contain p-7 mix-blend-multiply transition-opacity duration-300 motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {images.length > 1 && (
          <>
            <button
              aria-label="Prethodna fotografija"
              className="icon-button absolute left-1 top-1/2 bg-porcelain"
              onClick={() => move(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Sledeća fotografija"
              className="icon-button absolute right-1 top-1/2 bg-porcelain"
              onClick={() => move(1)}
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="my-3 flex justify-center gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              aria-label={`Fotografija ${i + 1}`}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className={`h-16 w-16 border p-2 ${index === i ? "border-gold" : "border-transparent"}`}
            >
              <img src={src} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
