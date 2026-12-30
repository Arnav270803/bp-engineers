import type { Route } from "./+types/products";
import { CustomCta } from "~/components/products/CustomCta";
import { ProductTabs } from "~/components/products/ProductTabs";
import { PageHero } from "~/components/site/PageHero";
import { productsHero, productsMeta } from "~/content/products";
import { breadcrumbData, pageMeta, productListData } from "~/lib/seo";

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: productsMeta.title,
    description: productsMeta.description,
    path: "/products",
    structuredData: [
      productListData(),
      breadcrumbData([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
      ]),
    ],
  });

export default function Products() {
  return (
    <>
      <PageHero {...productsHero} />
      <ProductTabs />
      <CustomCta />
    </>
  );
}
