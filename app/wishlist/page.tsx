'use client';

import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { removeFromWishlist, clearWishlist } from '@/redux/slices/wishlistSlice';
import { addToCart } from '@/redux/slices/cartSlice';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export default function Wishlist() {
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const dispatch = useAppDispatch();

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">❤️</div>
          <h2 className="text-2xl font-bold">Your wishlist is empty</h2>
          <p className="text-gray-500">Start saving your favorite items</p>
          <Link
            href="/"
            className="inline-block bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition"
          >
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">My Wishlist</h1>
        <button
          onClick={() => dispatch(clearWishlist())}
          className="text-red-600 hover:text-red-700 transition text-sm font-semibold"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlistItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}