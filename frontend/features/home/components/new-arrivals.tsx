"use client";

import { useRouter } from "next/navigation";
import { oversizedProducts } from "../data/product";
import "./new-arrivals.css";

export default function NewArrivalsSection() {
  const router = useRouter();
  const featuredProduct = oversizedProducts[0];
  const otherProducts = oversizedProducts.slice(1, 4);

  const handleProductClick = (productId: number) => {
    router.push(`/products/${productId}`);
  };

  return (
    <section id="new-arrivals" className="new-arrivals-section">
      <div className="container">
        {/* Section Heading */}
        <div className="new-arrivals-heading-wrapper">
          <div>
            <p className="new-arrivals-tag">THE LATEST DROP</p>

            <h2 className="new-arrivals-title">
              THE NEW
              <span className="new-arrivals-title-accent">EDITION.</span>
            </h2>
          </div>

          <p className="new-arrivals-desc">
            Fresh silhouettes. Timeless essentials. Discover the latest
            additions to our oversized collection.
          </p>
        </div>

        {/* Editorial Product Layout */}
        <div className="new-arrivals-grid">
          {/* Featured Product */}
          <div className="group">
            <div className="new-arrivals-featured-img-wrap">
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="new-arrivals-img"
                onClick={() => handleProductClick(featuredProduct.id)}
              />

              <span className="new-arrivals-badge">FEATURED</span>
            </div>

            <div className="new-arrivals-meta-row">
              <div>
                <h3 className="new-arrivals-prod-title">
                  {featuredProduct.name}
                </h3>
                <p className="new-arrivals-price">₹{featuredProduct.price}</p>
              </div>

              <span className="new-arrivals-counter">01 / 04</span>
            </div>
          </div>

          {/* Supporting Products */}
          <div className="new-arrivals-supporting-col">
            {otherProducts.map((product, index) => (
              <div key={product.id} className="group new-arrivals-item-row">
                <div className="new-arrivals-thumb-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="new-arrivals-img"
                    onClick={() => handleProductClick(product.id)}
                  />
                </div>

                <div>
                  <p className="new-arrivals-item-tag">
                    0{index + 2} / NEW ARRIVAL
                  </p>

                  <h3 className="new-arrivals-item-title">{product.name}</h3>

                  <p className="new-arrivals-price mt-2">₹{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
