'use client';

import { Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { useAppDispatch } from '@/redux/hooks';
import { addToCart } from '@/redux/slices/cartSlice';
import { addToWishlist } from '@/redux/slices/wishlistSlice';
import { Heart, ShoppingBag, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleAddToWishlist = () => {
    dispatch(addToWishlist(product));
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden rounded-t-lg bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {product.isNew && (
            <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded">
              New
            </span>
          )}
          {product.isSale && (
            <span className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
              Sale
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              handleAddToWishlist();
            }}
            className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
          >
            <Heart size={18} className="text-gray-600 hover:text-red-600" />
          </button>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-500">{product.brand}</p>
            <Link href={`/products/${product.id}`}>
              <h3 className="font-semibold hover:text-gray-700 transition-colors line-clamp-1">
                {product.name}
              </h3>
            </Link>
          </div>
          <div className="flex items-center space-x-1 text-sm">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span>{product.rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-lg">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;