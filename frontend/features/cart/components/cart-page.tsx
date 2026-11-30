"use client";

import { useCart } from "@/features/cart/context/cart-context";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import "./cart-page.css";

export default function CartPage() {
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart } =
    useCart();

  return (
    <main className="cart-page-main">
      <div className="cart-header-wrap">
        <h1 className="cart-title">Shopping Bag</h1>
        <p className="cart-count-text">
          {cartCount} {cartCount === 1 ? "item" : "items"} in your bag
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty-wrap">
          <h2 className="cart-empty-title">Your bag is empty</h2>

          <p className="cart-empty-desc">Discover something you'll love.</p>

          <a href="/#collections" className="cart-explore-btn">
            EXPLORE COLLECTIONS
          </a>
        </div>
      ) : (
        <div>
          <div className="cart-continue-shopping">
            <Link href="/#collections">← CONTINUE SHOPPING</Link>
          </div>
          <div className="cart-grid">
            {/* Cart Items */}
            <div className="cart-items-col">
              {cartItems.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="cart-item-row"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />

                  <div className="cart-item-details">
                    <div>
                      <h3 className="cart-item-name">{item.name}</h3>
                      <p className="mt-2 text-xs text-muted">
                        Size: {item.size}
                      </p>

                      <p className="cart-item-price">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="cart-item-actions">
                      {/* Quantity Controls */}
                      <div className="cart-qty-control-group">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.quantity - 1,
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="cart-qty-btn"
                        >
                          −
                        </button>

                        <span className="cart-qty-display">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.quantity + 1,
                            )
                          }
                          className="cart-qty-btn"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.size)
                        }
                        aria-label={`Remove ${item.name} (${item.size})`}
                        className="text-muted transition-colors hover:text-accent"
                      >
                        <Trash2 size={17} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                  <p className="cart-item-subtotal">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="cart-summary-box">
              <h2 className="cart-summary-title">Order Summary</h2>

              <div className="cart-summary-row">
                <span className="cart-summary-muted">
                  Subtotal ({cartCount} items)
                </span>
                <span className="cart-summary-value">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="cart-summary-row">
                <span className="cart-summary-muted">Shipping</span>
                <span className="cart-summary-muted">
                  Calculated at checkout
                </span>
              </div>

              <div className="cart-summary-divider" />

              <div className="cart-summary-total-row">
                <span className="cart-summary-value">Total</span>
                <span className="cart-summary-accent">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <button type="button" className="cart-checkout-btn">
                PROCEED TO CHECKOUT
              </button>
            </aside>
          </div>
        </div>
      )}
    </main>
  );
}
