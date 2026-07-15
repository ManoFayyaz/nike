'use client';

import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from '@/redux/slices/cartSlice';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';

export default function Cart() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">🛒</div>
          <h2 className="text-2xl font-bold">Your cart is empty</h2>
          <p className="text-gray-500">Looks like you haven't added anything yet</p>
          <Link
            href="/"
            className="inline-block bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold">Shopping Cart</h1>
          <span className="text-gray-500">({totalItems} items)</span>
        </div>
        <button
          onClick={() => dispatch(clearCart())}
          className="text-red-600 hover:text-red-700 transition text-sm font-semibold"
        >
          Clear Cart
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border rounded-lg hover:shadow-md transition"
            >
              <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.brand}</p>
                <p className="font-bold">${item.price}</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center border rounded-full">
                  <button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    className="p-2 hover:bg-gray-100 rounded-l-full transition"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-10 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    className="p-2 hover:bg-gray-100 rounded-r-full transition"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:w-96">
          <div className="bg-gray-50 p-6 rounded-lg space-y-4 sticky top-24">
            <h2 className="text-xl font-bold">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="border-t pt-2 font-bold flex justify-between text-base">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <button className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition">
              Proceed to Checkout
            </button>
            <Link
              href="/"
              className="flex items-center justify-center space-x-2 text-sm text-gray-600 hover:text-black transition"
            >
              <ArrowLeft size={16} />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}