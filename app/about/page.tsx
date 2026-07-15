'use client';

import Link from 'next/link';
import { useAppSelector } from '@/redux/hooks';
import { ShoppingBag, Heart, CheckCircle } from 'lucide-react';

export default function About() {
  const cartCount = useAppSelector((state) => state.cart.items.length);
  const wishlistCount = useAppSelector((state) => state.wishlist.items.length);
  const cartItems = useAppSelector((state) => state.cart.items);

  return (
    <div className="min-h-[80vh] max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold mb-8">About Nike Store</h1>
      
      {/* Demo Cards to Show State Persistence */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <div className="flex items-center space-x-3 mb-2">
            <ShoppingBag className="text-black" size={24} />
            <span className="font-semibold">Cart Items</span>
          </div>
          <p className="text-3xl font-bold">{cartCount}</p>
          <p className="text-sm text-gray-500 mt-1">
            {cartCount === 0 ? 'No items in cart' : `${cartCount} item(s) ready`}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <div className="flex items-center space-x-3 mb-2">
            <Heart className="text-red-600" size={24} />
            <span className="font-semibold">Wishlist</span>
          </div>
          <p className="text-3xl font-bold">{wishlistCount}</p>
          <p className="text-sm text-gray-500 mt-1">
            {wishlistCount === 0 ? 'No saved items' : `${wishlistCount} item(s) saved`}
          </p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg shadow-md border border-green-200">
          <div className="flex items-center space-x-3 mb-2">
            <CheckCircle className="text-green-600" size={24} />
            <span className="font-semibold">Status</span>
          </div>
          <p className="text-sm text-green-700 font-medium"> State Persists</p>
          <p className="text-xs text-gray-600 mt-1">
            Navigation doesn't reset Redux state
          </p>
        </div>
      </div>

      {/* Explanation for Mentor */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200">
        <h2 className="text-xl font-semibold mb-3"> Redux State Persistence Demo</h2>
        <p className="text-gray-600 mb-3">
          This page shows that Redux state (cart and wishlist) persists across all pages.
          Try adding items to cart or wishlist, then navigate between:
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Home
          </Link>
          <Link href="/cart" className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Cart
          </Link>
          <Link href="/wishlist" className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Wishlist
          </Link>
          <Link href="/search" className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Search
          </Link>
          <Link href="/about" className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            About (You are here)
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-2"> Redux Features</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>• Cart state persists across all pages</li>
            <li>• Wishlist state remains consistent</li>
            <li>• Counts update in real-time via useSelector</li>
            <li>• Actions dispatch to update global state</li>
          </ul>
        </div>
        <div className="border rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-2"> Navigation Test</h3>
          <ol className="space-y-2 text-gray-600 text-sm list-decimal list-inside">
            <li>Add items to cart/wishlist</li>
            <li>Navigate to different pages</li>
            <li>Check counts stay consistent</li>
            <li>Redux state is global and shared</li>
          </ol>
        </div>
      </div>

      {/* Current Items Preview */}
      {cartItems.length > 0 && (
        <div className="mt-8 border-t pt-6">
          <h3 className="font-semibold mb-3"> Items in Your Cart:</h3>
          <div className="space-y-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm bg-white p-3 rounded border">
                <span>{item.name}</span>
                <span>Qty: {item.quantity} × ${item.price}</span>
              </div>
            ))}
            {/* {cartItems.length > 3 && (
              <p className="text-sm text-gray-500">...and {cartItems.length - 3} more items</p>
            )} */}
          </div>
        </div>
      )}
    </div>
  );
}