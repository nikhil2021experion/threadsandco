export type WishlistItem = {
  productId: number;
  name: string;
  price: number;
  image: string;
  sizes: string[];
};

export type WishlistContextType = {
  wishlistItems: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  wishlistCount: number;
};