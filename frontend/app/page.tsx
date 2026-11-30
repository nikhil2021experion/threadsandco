"use client";

import { useState } from "react";
import HeroSection from "@/features/home/components/hero-section";
import CategorySection from "@/features/home/components/category-section";
import NewArrivalsSection from "@/features/home/components/new-arrivals";
import LoginModal from "../core-components/auth/login-modal";

export default function Home() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleLoginSuccess = () => {
    alert("Login successful!");
  };

  return (
    <main id="top" className="min-h-screen">
      {/* Pass the open trigger down to your header */}
      
      <HeroSection />
      <section className="container flex min-h-[70vh] flex-col items-center justify-center text-center">
        <p className="mb-4 text-xs tracking-[0.3em] text-accent">
          EVERYDAY. ELEVATED.
        </p>

        <h1 className="text-7xl text-foreground md:text-9xl">
          THREADS. & Co
        </h1>

        <p className="mt-5 text-sm tracking-wider text-muted">
          A NEW PERSPECTIVE ON EVERYDAY FASHION.
        </p>
      </section>
      <CategorySection />
      <NewArrivalsSection />

      {/* Login Modal rendered at the root level */}
      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </main>
  );
}