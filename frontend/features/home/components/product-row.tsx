"use client";

import { Heart } from "lucide-react";
import "./product-row.css";
import { useCart } from "@/features/cart/context/cart-context";
import { useState } from "react";
import { useWishlist } from "@/features/wishlist/context/wishlist-context";
import Link from "next/link";

export type Product = {
  id: number;
  name: string;
  price: number;
  color: string; 
  image: string;
  sizes: string[];
};

type ProductRowProps = {
  title: string;
  products: Product[];
};

export default function ProductRow({ title, products }: ProductRowProps) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>(
    {},
  );

  const handleAddToCart = (product: Product) => {
    const size = selectedSizes[product.id];

    if (!size) {
      alert("Please select a size.");
      return;
    }

    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
    });

    alert(`${product.name} (Size: ${size}) added to cart!`);
  };

  const handleToggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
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

  return (
    <section>
      <div className="product-row-header">
        <h2 className="product-row-title">{title}</h2>
      </div>

      <div className="product-row-scroll-container">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            {/* Product Image */}
            <div className="product-img-wrapper group">
              <Link
                href={`/products/${product.id}`}
                aria-label={`View ${product.name} details`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                />
              </Link>

              {/* Wishlist Icon */}

              <button
                type="button"
                onClick={() => handleToggleWishlist(product)}
                aria-label={
                  isInWishlist(product.id)
                    ? `Remove ${product.name} from wishlist`
                    : `Add ${product.name} to wishlist`
                }
                className="product-wishlist-btn"
              >
                <Heart
                  size={18}
                  strokeWidth={1.5}
                  fill={isInWishlist(product.id) ? "#C7B995" : "none"}
                  color={isInWishlist(product.id) ? "#C7B995" : "currentColor"}
                />
              </button>
            </div>

            {/* Product Details */}
            <div className="product-details">
              <h3 className="product-name">{product.name}</h3>

              <div className="product-size-container">
                <span className="product-size-label">SIZE:</span>

                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      setSelectedSizes((prev) => ({
                        ...prev,
                        [product.id]: size,
                      }))
                    }
                    aria-pressed={selectedSizes[product.id] === size}
                    className={`product-size-btn ${
                      selectedSizes[product.id] === size
                        ? "product-size-btn-active"
                        : "product-size-btn-inactive"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <p className="product-price">₹{product.price}</p>

              {/* Product Actions */}
              <div className="threads-action-buttons">
                <button
                  type="button"
                  className="threads-action-btn threads-add-cart"
                  onClick={() => handleAddToCart(product)}
                >
                  <span className="threads-action-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                  </span>
                  <span className="threads-action-label">ADD TO CART</span>
                </button>

                <button
                  type="button"
                  className="threads-action-btn threads-buy-now"
                >
                  <span className="threads-action-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                  </span>
                  <span className="threads-action-label">BUY NOW</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
