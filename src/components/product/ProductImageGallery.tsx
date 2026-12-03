import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useRef, useState } from "react";
import type { ProductDetail } from "../../data/product/types";
import {
  ProductActions,
  type ProductActionsProps,
} from "../products/ProductActions";

type Props = ProductActionsProps & {
  detail: ProductDetail;
  index: number;
  onIndex: (index: number) => void;
  onFullscreen?: () => void;
  fullscreen?: boolean;
};
export function ProductImageGallery({
  detail,
  index,
  onIndex,
  onFullscreen,
  fullscreen = false,
  ...actions
}: Props) {
  const [zoom, setZoom] = useState(false);
  const touch = useRef<number | null>(null);
  const images = detail.images;
  const current = images[index] ?? images[0];
  const step = (delta: number) => {
    setZoom(false);
    onIndex((index + delta + images.length) % images.length);
  };
  return (
    <section
      aria-label="Galerija proizvoda"
      data-pdp-gallery
      className="relative isolate flex min-w-0 flex-col overflow-hidden bg-vault text-ivory"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        }
      }}
    >
      <img
        src="/images/category/commerce/stone-espresso.webp"
        alt=""
        aria-hidden="true"
        width="720"
        height="720"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-[110px] -z-10 h-[calc(100%_-_110px)] w-full object-cover opacity-55"
      />
      <div className="absolute right-3 top-3 z-10 flex bg-vault/75 [&_button]:text-ivory [&_svg]:h-[23px] [&_svg]:w-[23px]">
        <ProductActions {...actions} />
        {!fullscreen && (
          <button
            onClick={onFullscreen}
            aria-label="Otvori galeriju preko celog ekrana"
            className="icon-button"
          >
            <Maximize size={23} />
          </button>
        )}
      </div>
      <div
        tabIndex={0}
        aria-label={`Fotografija ${index + 1} od ${images.length}. Strelicama menjate prikaz.`}
        className={`relative flex items-center justify-center overflow-auto ${fullscreen ? "h-[60dvh] min-h-[300px]" : "h-[350px] sm:h-[430px] lg:h-[520px] xl:h-[570px]"}`}
        onTouchStart={(e) => {
          touch.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (
            touch.current !== null &&
            Math.abs(e.changedTouches[0].clientX - touch.current) > 45
          )
            step(e.changedTouches[0].clientX < touch.current ? 1 : -1);
          touch.current = null;
        }}
      >
        {images.map((image, i) => (
          <img
            key={image.src}
            src={zoom && i === index ? image.full : (image.cutout ?? image.src)}
            alt={i === index ? image.alt : ""}
            aria-hidden={i !== index}
            width={image.width}
            height={image.height}
            fetchPriority={i === 0 && !fullscreen ? "high" : undefined}
            loading={i === 0 ? "eager" : "lazy"}
            style={
              zoom && i === index
                ? { maxWidth: image.width, maxHeight: image.height }
                : undefined
            }
            className={`pointer-events-none absolute h-[80%] w-[90%] sm:h-[90%] object-contain transition-opacity duration-[400ms] motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"} ${zoom ? "" : "drop-shadow-[10px_12px_10px_rgba(0,0,0,.4)]"}`}
          />
        ))}
        {images.length > 1 && (
          <>
            <button
              onClick={() => step(-1)}
              aria-label="Prethodna fotografija"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-sand/45 bg-vault/80 hover:bg-espresso"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Sledeća fotografija"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-sand/45 bg-vault/80 hover:bg-espresso"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
        <button
          onClick={() => (fullscreen ? setZoom(!zoom) : onFullscreen?.())}
          className="absolute bottom-3 right-3 flex min-h-11 items-center gap-2 border border-sand/40 bg-vault/80 px-4 text-sm"
        >
          {zoom ? <ZoomOut size={21} /> : <ZoomIn size={21} />}{" "}
          {fullscreen
            ? zoom
              ? "Studijski prikaz"
              : "Izvorna fotografija"
            : "Uvećaj"}
        </button>
      </div>
      {images.length > 1 && (
        <div
          className="flex justify-center gap-3 overflow-x-auto px-5 pb-5 pt-2"
          aria-label="Izaberite fotografiju"
        >
          {images.map((image, i) => (
            <button
              key={image.src}
              onClick={() => {
                setZoom(false);
                onIndex(i);
              }}
              aria-label={`Prikaži fotografiju ${i + 1}`}
              aria-pressed={i === index}
              className={`h-[76px] w-[100px] shrink-0 border p-1 transition-colors sm:h-[90px] sm:w-[120px] ${i === index ? "border-sand bg-sand/15" : "border-sand/25 bg-vault/35 hover:border-sand"}`}
            >
              <img
                src={image.cutout ?? image.src}
                alt=""
                width="100"
                height="90"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
      {fullscreen && (
        <p className="px-5 pb-4 text-center text-xs text-sand">
          Izvorna rezolucija: {current.width} × {current.height} px. Dodatni
          detalji nisu veštački generisani.
        </p>
      )}
    </section>
  );
}
