import ProductRow from "./product-row";

import {
  oversizedProducts,
  regularFitProducts,
  unisexProducts,
} from "../data/product";

export default function CategorySection() {
  return (

    <section id="collections" className="container pt-20 pb-40">
      <div className="mb-12">
        <p className="text-sm tracking-[0.3em] text-[#C7B995]">
          EXPLORE OUR COLLECTIONS
        </p>

        <h2 className="mt-3 text-4xl font-semibold">
          Find Your Style
        </h2>
      </div>

      <div className="space-y-28">
        <ProductRow
          title="Oversized T-Shirts"
          products={oversizedProducts}
        />

        <ProductRow
          title="Regular Fit"
          products={regularFitProducts}
        />

        <ProductRow
          title="Unisex Collection"
          products={unisexProducts}
        />
      </div>
    </section>
  );
}
