"use client";

import { useState } from "react";
import { useWishlist } from "@/features/wishlist/context/wishlist-context";
import { useCart } from "@/features/cart/context/cart-context";
import { Heart, Trash2 } from "lucide-react";
import Link from "next/link";
import "./wishlist-page.css";
import "@/features/home/components/product-row.css";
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

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>(
    {},
  );

  const handleAddToCart = (item: (typeof wishlistItems)[number]) => {
    const size = selectedSizes[item.productId];

    if (!size) {
      alert("Please select a size.");
      return;
    }

    addToCart({
      productId: item.productId,
      name: item.name,
      price: item.price,
      image: item.image,
      size,
    });

    alert(`${item.name} (Size: ${size}) added to cart!`);
  };

  return (
    <main className="wishlist-page-main">
      <div className="wishlist-container">
        {/* Page Header */}
        <div className="wishlist-header">
          <p className="wishlist-subtitle">YOUR PERSONAL COLLECTION</p>

          <h1 className="wishlist-title">My Wishlist</h1>

          <p className="wishlist-count">
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1 ? "item" : "items"} saved
          </p>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="wishlist-empty-wrap">
            <Heart size={42} strokeWidth={1} className="wishlist-empty-icon" />

            <h2 className="wishlist-empty-title">Your wishlist is empty</h2>

            <p className="wishlist-empty-desc">
              Save the pieces you love and find them here later.
            </p>

            <Link href="/#collections" className="wishlist-explore-btn">
              EXPLORE COLLECTIONS
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlistItems.map((item) => {
              const product = allProducts.find(
                (product) => product.id === item.productId,
              );

              if (!product) return null;

              return (
                <div key={item.productId} className="wishlist-card group">
                  <div className="wishlist-img-wrapper">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="wishlist-img"
                    />

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.productId)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="wishlist-remove-btn"
                    >
                      <Trash2 size={17} strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="wishlist-card-details">
                    <h3 className="wishlist-card-name">{item.name}</h3>

                    {/* Size Selection */}
                    <div className="product-size-container">
                      <span className="product-size-label">SIZE:</span>

                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({
                              ...prev,
                              [item.productId]: size,
                            }))
                          }
                          aria-pressed={selectedSizes[item.productId] === size}
                          className={`product-size-btn ${
                            selectedSizes[item.productId] === size
                              ? "product-size-btn-active"
                              : "product-size-btn-inactive"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>

                    <p className="wishlist-card-price">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <button
                      type="button"
                      className="threads-action-btn threads-add-cart"
                      onClick={() => handleAddToCart(item)}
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
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
