
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type {
  WishlistItem,
  WishlistContextType,
} from "../types/wishlist-types";

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);

const WISHLIST_STORAGE_KEY = "threads-wishlist";

type WishlistProviderProps = {
  children: ReactNode;
};

export function WishlistProvider({ children }: WishlistProviderProps) {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load wishlist from localStorage
  useEffect(() => {
    try {
      const storedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);

      if (storedWishlist) {
        const parsedWishlist: unknown = JSON.parse(storedWishlist);

        if (Array.isArray(parsedWishlist)) {
          setWishlistItems(parsedWishlist as WishlistItem[]);
        }
      }
    } catch (error) {
      console.error("Failed to load wishlist:", error);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save wishlist to localStorage
  useEffect(() => {
    if (!isInitialized) return;

    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems, isInitialized]);

  // Add product to wishlist
  const addToWishlist = (item: WishlistItem) => {
    setWishlistItems((prevItems) => {
      const alreadyExists = prevItems.some(
        (wishlistItem) => wishlistItem.productId === item.productId
      );

      if (alreadyExists) return prevItems;

      return [...prevItems, item];
    });
  };

  // Remove product from wishlist
  const removeFromWishlist = (productId: number) => {
    setWishlistItems((prevItems) =>
      prevItems.filter((item) => item.productId !== productId)
    );
  };

  // Check whether product is in wishlist
  const isInWishlist = (productId: number) => {
    return wishlistItems.some((item) => item.productId === productId);
  };

  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside a WishlistProvider");
  }

  return context;
}
