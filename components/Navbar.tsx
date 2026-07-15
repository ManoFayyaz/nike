'use client';

import Link from 'next/link';
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react';
import { useAppSelector } from '@/redux/hooks';
import { useState } from 'react';

const Navbar = () => {
  const cartCount = useAppSelector((state) => state.cart.items.length);
  const wishlistCount = useAppSelector((state) => state.wishlist.items.length);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl tracking-tight">
            NIKE
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-gray-600 transition">
              Home
            </Link>
            <Link href="/about" className="hover:text-gray-600 transition">
              About
            </Link>
            <Link href="/search" className="hover:text-gray-600 transition">
              Search
            </Link>
          </div>

          {/* Right side - Icons */}
          <div className="flex items-center space-x-4">
            <Link href="/search" className="p-2 hover:bg-gray-100 rounded-full transition">
              <Search size={22} />
            </Link>
            <Link href="/wishlist" className="p-2 hover:bg-gray-100 rounded-full transition relative">
              <Heart size={22} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link href="/cart" className="p-2 hover:bg-gray-100 rounded-full transition relative">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;