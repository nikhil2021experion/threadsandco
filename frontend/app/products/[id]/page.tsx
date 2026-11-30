import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetailsClient from "@/features/home/components/product-details-client";
import "./page.css";

import {
  oversizedProducts,
  regularFitProducts,
  unisexProducts,
} from "@/features/home/data/product";

const allProducts = [
  ...oversizedProducts,
  ...regularFitProducts,
  ...unisexProducts,
];

type ProductDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <main className="pdp-page-main">
      <div className="pdp-page-container">
        <Suspense fallback={<ProductLoading />}>
          <ProductDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}


function ProductLoading() {
  return (
    <div className="pdp-loading-wrap" aria-live="polite">
      <p className="pdp-loading-text">Loading product details...</p>
    </div>
  );
}

async function ProductDetails({ params }: ProductDetailsPageProps) {
  const { id } = await params;

  const productId = Number(id);

  const product = allProducts.find((item) => item.id === productId);

  if (!product) notFound();

  const relatedProducts = oversizedProducts.some(
    (item) => item.id === productId
  )
    ? oversizedProducts
    : regularFitProducts.some((item) => item.id === productId)
      ? regularFitProducts
      : unisexProducts;

  return (
    <ProductDetailsClient
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}