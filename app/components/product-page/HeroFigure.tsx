import { useId, useRef, useState, type ReactNode } from "react";
import { productPageText, type HeroImage, type ProductPage } from "~/content/product-pages";
import { FigureCaption } from "./Chapter";
import { ProductDrawing } from "./ProductDrawing";

const figureClasses = "mt-8 px-editorial-gutter upto-900:mt-7.5 upto-900:px-5";
const plateNote =
  "absolute font-editorial-sans text-9 leading-[14px] tracking-caps-wide text-editorial-on-dark-muted uppercase";
const slideClasses = "w-full shrink-0 snap-start snap-always";
const arrowSide = { previous: "left-5 upto-900:left-3", next: "right-5 upto-900:right-3" };
const arrowPath = { previous: "M13 5H1M5 1L1 5L5 9", next: "M1 5H13M9 1L13 5L9 9" };

/** The figure's dark sheet: a faint grid inside a thin frame. */
function Sheet({ children }: { children: ReactNode }) {
  const grid = `grid${useId().replace(/[^\w-]/g, "")}`;
  return (
    <div className="relative flex h-[374px] items-center justify-center overflow-hidden bg-editorial-dark upto-900:h-60">
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={grid} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="rgba(238,236,229,0.07)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${grid})`} />
      </svg>
      <div className="pointer-events-none absolute inset-3 border border-[rgba(238,236,229,0.12)]"></div>
      {children}
    </div>
  );
}

/** The product's drawing on the dark sheet: the whole figure until there are pictures, then their last slide. */
function DrawingPlate({ page }: { page: ProductPage }) {
  return (
    <Sheet>
      <ProductDrawing
        kind={page.drawing}
        tone="dark"
        className="relative aspect-[4/3] h-[88%] upto-900:h-[70%]"
      />
      <span className={`${plateNote} top-6 left-7 upto-900:top-5 upto-900:left-6`}>
        {`${productPageText.drawingNumber}${page.category.drawingPrefix}${page.number} · ${productPageText.elevation}`}
      </span>
      <span className={`${plateNote} right-7 bottom-6 text-right upto-900:right-6 upto-900:bottom-5`}>
        {productPageText.madeBy}
        <br />
        {`${page.shortName} · ${productPageText.notToScale}`}
      </span>
    </Sheet>
  );
}

/** A picture filling the figure, or shown whole on its dark sheet. Pictures after the first load as they come near. */
function Picture({ image, lazy }: { image: HeroImage; lazy: boolean }) {
  const loading = lazy ? "lazy" : undefined;
  if (image.layout === "fill") {
    return (
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={loading}
        className="h-[374px] w-full object-cover upto-900:h-60"
      />
    );
  }
  return (
    <Sheet>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={loading}
        className="relative h-[88%] w-auto max-w-[88%] object-contain upto-900:h-[82%]"
      />
    </Sheet>
  );
}

function ArrowButton({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={productPageText.slides[direction]}
      onClick={onClick}
      className={`absolute top-[calc(50%-22px)] ${arrowSide[direction]} flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-editorial-line bg-editorial-surface text-editorial-ink hover:border-editorial-accent hover:bg-editorial-accent hover:text-editorial-surface upto-900:top-[calc(50%-18px)] upto-900:h-9 upto-900:w-9`}
    >
      <svg
        width="14"
        height="10"
        viewBox="0 0 14 10"
        fill="none"
        className="stroke-current"
        strokeWidth={1.4}
        aria-hidden="true"
      >
        <path d={arrowPath[direction]} />
      </svg>
    </button>
  );
}

const twoDigits = (value: number) => String(value).padStart(2, "0");

/**
 * The product's pictures as a slideshow, ending with its drawing. The slides
 * sit side by side in a row that scrolls and snaps to each one, so a phone
 * swipes through them and the arrow keys move between them once the row has
 * focus. The buttons step one slide at a time and wrap around at the ends.
 * The slideshow never moves by itself.
 */
function Slideshow({ page, images }: { page: ProductPage; images: HeroImage[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const count = images.length + 1;
  const text = productPageText.slides;
  const caption = images[current]?.caption ?? page.hero.caption;
  const slideLabel = (index: number) => `${index + 1} ${text.of} ${count}`;

  function follow() {
    const element = row.current;
    if (element) setCurrent(Math.min(count - 1, Math.round(element.scrollLeft / element.clientWidth)));
  }

  function show(index: number) {
    const element = row.current;
    if (!element) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({
      left: ((index + count) % count) * element.clientWidth,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <figure className={figureClasses}>
      <div className="relative">
        <div
          ref={row}
          onScroll={follow}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={`${page.shortName}: ${text.label}`}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, index) => (
            <div
              key={image.src}
              role="group"
              aria-roledescription="slide"
              aria-label={slideLabel(index)}
              className={slideClasses}
            >
              <Picture image={image} lazy={index > 0} />
            </div>
          ))}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={slideLabel(images.length)}
            className={slideClasses}
          >
            <DrawingPlate page={page} />
          </div>
        </div>
        <ArrowButton direction="previous" onClick={() => show(current - 1)} />
        <ArrowButton direction="next" onClick={() => show(current + 1)} />
      </div>
      <FigureCaption
        number="01"
        text={caption}
        aside={`${twoDigits(current + 1)} / ${twoDigits(count)}`}
        live
      />
    </figure>
  );
}

/** The large figure under the headline: the product's slideshow, or its drawing while it has no pictures. */
export function HeroFigure({ page }: { page: ProductPage }) {
  const images = page.hero.images ?? [];
  if (images.length > 0) return <Slideshow page={page} images={images} />;
  return (
    <figure className={figureClasses}>
      <DrawingPlate page={page} />
      <FigureCaption number="01" text={page.hero.caption} aside={productPageText.scroll} />
    </figure>
  );
}
