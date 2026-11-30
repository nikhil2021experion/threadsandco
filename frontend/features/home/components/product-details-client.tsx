"use client";

import { useState } from "react";
import type { Product } from "./product-row";
import { useCart } from "@/features/cart/context/cart-context";
import { useWishlist } from "@/features/wishlist/context/wishlist-context";
import { Heart } from "lucide-react";
import Link from "next/link";
import "./product-details-client.css";
import { useRouter } from "next/navigation";

type ProductDetailsClientProps = {
  product: Product;
  relatedProducts: Product[];
};

const COLOR_MAP: Record<string, string> = {
  White: "#FFFFFF",
  Black: "#000000",
  Beige: "#D6C3A5",
  "Olive Green": "#556B2F",
  "Navy Blue": "#1B2A4A",
  Brown: "#795548",
  Grey: "#808080",
};

export default function ProductDetailsClient({
  product,
  relatedProducts,
}: ProductDetailsClientProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const router = useRouter();

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }

    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
    });

    alert(`${product.name} (Size: ${selectedSize}) added to cart!`);
  };

  const handleToggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        sizes: product.sizes,
      });
    }
  };

  const handleColorChange = (productId: number) => {
    router.push(`/products/${productId}`);
  };

  return (
    <div>
      <Link href="/#top" className="pdp-back-link">
        ← Back to Home
      </Link>

      <div className="pdp-grid">
        {/* Product Image */}
        <div className="pdp-img-wrapper">
          <img src={product.image} alt={product.name} className="pdp-img" />
        </div>

        {/* Product Information */}
        <div className="pdp-info-col">
          <p className="pdp-brand">THREADS. & CO</p>

          <h1 className="pdp-title">{product.name}</h1>

          <p className="pdp-price">₹{product.price.toLocaleString("en-IN")}</p>

          <div className="pdp-color-section">
            <p className="pdp-color-label">
              Color: <span className="pdp-color-value">{product.color}</span>
            </p>

            <div className="pdp-color-list">
              {relatedProducts.map((relatedProduct) => {
                const isSelected = relatedProduct.id === product.id;
                const swatchColor =
                  (relatedProduct.color && COLOR_MAP[relatedProduct.color]) ||
                  "#879397";

                return (
                  <button
                    key={relatedProduct.id}
                    type="button"
                    onClick={() => handleColorChange(relatedProduct.id)}
                    title={relatedProduct.color}
                    aria-label={`Select ${relatedProduct.color}`}
                    aria-pressed={isSelected}
                    className={`pdp-color-swatch ${
                      isSelected
                        ? "pdp-color-swatch-active"
                        : "pdp-color-swatch-inactive"
                    }`}
                    style={{ backgroundColor: swatchColor }}
                  />
                );
              })}
            </div>
          </div>

          <div className="pdp-divider" />

          <p className="pdp-description">
            Designed for everyday comfort and effortless style. Discover your
            perfect fit with THREADS. & CO.
          </p>

          {/* Size Selection */}
          <div className="pdp-size-section">
            <p className="pdp-size-label">SELECT SIZE</p>

            <div className="pdp-size-list">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`pdp-size-btn ${
                    selectedSize === size
                      ? "pdp-size-btn-active"
                      : "pdp-size-btn-inactive"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="pdp-add-cart-btn"
          >
            ADD TO CART
          </button>

          <button
            type="button"
            onClick={handleToggleWishlist}
            className="pdp-wishlist-btn"
          >
            <Heart
              size={18}
              fill={isWishlisted ? "currentColor" : "none"}
              className={isWishlisted ? "pdp-wishlist-icon-active" : ""}
            />

            {isWishlisted ? "REMOVE FROM WISHLIST" : "ADD TO WISHLIST"}
          </button>
        </div>
      </div>
    </div>
  );
}