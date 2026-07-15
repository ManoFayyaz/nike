'use client';

import { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { setSearchTerm, clearSearch } from '@/redux/slices/searchSlice';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { Search, X } from 'lucide-react';
import Link from 'next/link';

export default function SearchPage() {
  const dispatch = useAppDispatch();
  const searchTerm = useAppSelector((state) => state.search.term);
  const [localSearch, setLocalSearch] = useState(searchTerm);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchTerm(localSearch));
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearch, dispatch]);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for shoes, brands, categories..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-black transition text-lg"
          />
          {localSearch && (
            <button
              onClick={() => {
                setLocalSearch('');
                dispatch(clearSearch());
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">
            {searchTerm ? `Results for "${searchTerm}"` : 'All Products'}
          </h2>
          <span className="text-gray-500">{filteredProducts.length} items</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">No products found</h3>
            <p className="text-gray-500">
              Try adjusting your search terms or browse our full collection
            </p>
            <Link
              href="/"
              className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition"
            >
              View All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}