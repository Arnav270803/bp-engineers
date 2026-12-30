import { Fragment } from "react";
import { AppLink } from "~/components/ui/AppLink";
import { productPageText, seriesLabel, type ProductPage } from "~/content/product-pages";
import { HeroFigure } from "./HeroFigure";

const crumbSeparator = "mx-4.25 font-normal text-editorial-faint upto-900:mx-2.5";

/** Breadcrumbs, the headline with its standfirst, and the large figure. */
export function ProductHero({ page }: { page: ProductPage }) {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center px-editorial-gutter pt-6 font-editorial-sans text-10 leading-[12px] font-bold tracking-caps-wide text-editorial-muted uppercase upto-900:px-5 upto-900:pt-4.5 upto-900:text-9"
      >
        <AppLink to="/products" className="flex items-center gap-2 hover:text-editorial-ink">
          <svg
            width="12"
            height="9"
            viewBox="0 0 12 9"
            fill="none"
            className="stroke-current"
            strokeWidth={1.3}
            aria-hidden="true"
          >
            <path d="M11.5 4.5H1M4.5 1L1 4.5L4.5 8" />
          </svg>
          {productPageText.allProducts}
        </AppLink>
        <span className={crumbSeparator}>/</span>
        <AppLink to="/products" className="hover:text-editorial-ink">
          {page.category.label}
        </AppLink>
        <span className={crumbSeparator}>/</span>
        <span>{page.number}</span>
      </nav>

      <section className="grid grid-cols-[minmax(0,1fr)_minmax(260px,26.2%)] gap-x-[5.5%] px-editorial-gutter upto-900:grid-cols-[minmax(0,1fr)] upto-900:px-5">
        <div>
          <p className="mt-18.5 flex items-center font-editorial-sans text-10 leading-[12px] font-bold tracking-caps-widest text-editorial-label uppercase before:mr-2.75 before:h-0.5 before:w-6.5 before:shrink-0 before:bg-editorial-accent before:content-[''] upto-900:mt-10 upto-900:text-9 upto-900:tracking-caps-wide">
            <span>
              {page.category.label}
              <span className="mr-[1.2em] ml-[0.9em] tracking-[0]">—</span>
              {page.hero.eyebrow}
            </span>
          </p>
          <h1 className="mt-6 text-editorial-display leading-[0.97] font-normal tracking-display upto-900:mt-4.5">
            {page.hero.title.lines.map((line) => (
              <Fragment key={line}>
                {line}
                <br />
              </Fragment>
            ))}
            <em className="text-editorial-accent">{page.hero.title.accent}</em>
          </h1>
        </div>
        <aside className="pt-23 upto-900:pt-8.5">
          <div className="text-23 leading-[1] text-editorial-faint">{seriesLabel(page)}</div>
          <p className="mt-19.5 text-24 leading-[31px] upto-900:mt-4 upto-900:text-21 upto-900:leading-[29px]">
            {page.hero.standfirst}
          </p>
          <div className="mt-11.5 border-t border-t-editorial-line-strong pt-4 font-editorial-sans text-10 leading-[17px] tracking-caps text-editorial-muted uppercase upto-900:mt-7">
            {productPageText.madeBy}
            <br />
            {productPageText.madeWhere}
          </div>
        </aside>
      </section>

      <HeroFigure page={page} />
    </>
  );
}
