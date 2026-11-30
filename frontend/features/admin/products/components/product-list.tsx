"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  oversizedProducts,
  regularFitProducts,
  unisexProducts,
} from "@/features/home/data/product";
import "./product-list.css";

const products = [
  ...oversizedProducts.map((product) => ({
    ...product,
    collection: "Oversized",
  })),
  ...regularFitProducts.map((product) => ({
    ...product,
    collection: "Regular Fit",
  })),
  ...unisexProducts.map((product) => ({
    ...product,
    collection: "Unisex",
  })),
];

type CollectionFilter =
  | "All Collections"
  | "Oversized"
  | "Regular Fit"
  | "Unisex";

export default function ProductList() {
  const [search, setSearch] = useState("");
  const [collection, setCollection] =
    useState<CollectionFilter>("All Collections");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.color.toLowerCase().includes(search.toLowerCase());

      const matchesCollection =
        collection === "All Collections" || product.collection === collection;

      return matchesSearch && matchesCollection;
    });
  }, [search, collection]);

  return (
    <div className="admin-products">
      <div className="admin-products-heading">
        <div>
          <h2>Product Management</h2>
          <p>Manage your T-shirt catalogue and product details.</p>
        </div>
      </div>

      <div className="admin-products-toolbar">
        <input
          type="text"
          placeholder="Search products or colours..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={collection}
          onChange={(event) =>
            setCollection(event.target.value as CollectionFilter)
          }
        >
          <option>All Collections</option>
          <option>Oversized</option>
          <option>Regular Fit</option>
          <option>Unisex</option>
        </select>
      </div>

      <div className="admin-products-grid-container">
        <div className="admin-products-grid-header">
          <span>Product</span>
          <span>Collection</span>
          <span>Colour</span>
          <span>Price</span>
          <span>Available Sizes</span>
        </div>

        <div className="admin-products-grid-body">
          {filteredProducts.map((product) => (
            <div className="admin-products-grid-row" key={product.id}>
              <div className="admin-grid-product">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={44}
                  height={52}
                  className="admin-grid-product-image"
                />
                <div>
                  <p>{product.name}</p>
                  <span>ID: #{product.id}</span>
                </div>
              </div>

              <span>{product.collection}</span>
              <span>{product.color}</span>
              <strong>₹{product.price.toLocaleString("en-IN")}</strong>
              <div className="admin-grid-sizes">
                {product.sizes.map((size) => (
                  <span key={size}>{size}</span>
                ))}
              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <div className="admin-products-empty">No products found.</div>
          )}
        </div>
      </div>

      <p className="admin-products-count">
        Showing {filteredProducts.length} of {products.length} products
      </p>
    </div>
  );
}
