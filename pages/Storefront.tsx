
import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Product } from '../types';
import { CATEGORIES } from '../constants';
// Added Search to the imports to resolve "Cannot find name 'Search'" errors on lines 159 and 204
import { Star, ShoppingCart, Filter, ArrowUpDown, Search } from 'lucide-react';

interface Props {
  products: Product[];
  addToCart: (p: Product) => void;
}

// Fixed ProductCard by declaring it as React.FC to properly handle the 'key' prop in JSX mapping
const ProductCard: React.FC<{ product: Product, addToCart: (p: Product) => void }> = ({ product, addToCart }) => {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.discountPrice && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            SAVE ${product.price - product.discountPrice}
          </span>
        )}
      </Link>
      <div className="p-5">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{product.category}</span>
          <div className="flex items-center text-yellow-400 text-xs">
            <Star className="w-3 h-3 fill-current" />
            <span className="ml-1 text-gray-600 font-medium">{product.rating}</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`} className="block text-gray-900 font-semibold mb-2 line-clamp-1 hover:text-indigo-600 transition">
          {product.name}
        </Link>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            {product.discountPrice ? (
              <>
                <span className="text-lg font-bold text-gray-900">${product.discountPrice}</span>
                <span className="text-xs text-gray-400 line-through">${product.price}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-900">${product.price}</span>
            )}
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-colors duration-200"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const Storefront: React.FC<Props> = ({ products, addToCart }) => {
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category');
  const [sort, setSort] = useState<'new' | 'price-asc' | 'price-desc'>('new');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (selectedCategory) {
      list = list.filter(p => p.category === selectedCategory);
    }
    if (searchQuery) {
      list = list.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    switch (sort) {
      case 'price-asc': return list.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
      case 'price-desc': return list.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
      default: return list;
    }
  }, [products, selectedCategory, sort, searchQuery]);

  return (
    <div className="flex-grow w-full">
      {/* Hero Section */}
      {!selectedCategory && (
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 py-16 md:py-24 overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 bg-indigo-500/30 text-indigo-100 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                Flash Sale - Up to 50% Off
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
                Elevate Your Lifestyle with <span className="text-indigo-400">SwiftShop</span>
              </h1>
              <p className="text-lg text-indigo-100 mb-8 opacity-90 leading-relaxed">
                Discover curated collections of premium electronics, fashion, and home essentials. 
                Experience seamless shopping with lightning-fast delivery.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-white text-indigo-900 rounded-xl font-bold hover:bg-indigo-50 transition shadow-lg">
                  Shop All Products
                </button>
                <button className="px-8 py-4 bg-indigo-500/20 text-white border border-indigo-400/30 rounded-xl font-bold hover:bg-indigo-500/40 transition backdrop-blur-sm">
                  View Collections
                </button>
              </div>
            </div>
          </div>
          <div className="hidden lg:block absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Category Icons */}
        {!selectedCategory && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Browse Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {CATEGORIES.map(cat => (
                <Link 
                  key={cat.id} 
                  to={`/?category=${cat.name}`}
                  className="group relative h-48 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
                >
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                    <span className="text-white font-bold text-lg">{cat.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Filters & Grid */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 flex items-center">
                  <Filter className="w-4 h-4 mr-2" /> Filters
                </h3>
                {selectedCategory && (
                  <Link to="/" className="text-xs text-indigo-600 font-semibold hover:underline">Clear All</Link>
                )}
              </div>
              <div className="relative mb-6">
                <input 
                  type="text" 
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              </div>
              
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Categories</p>
                {CATEGORIES.map(cat => (
                  <Link 
                    key={cat.id}
                    to={`/?category=${cat.name}`}
                    className={`block px-3 py-2 rounded-lg text-sm font-medium transition ${
                      selectedCategory === cat.name ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Sort By</p>
              <select 
                value={sort}
                onChange={(e) => setSort(e.target.value as any)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="new">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory || 'Trending Now'}
                <span className="ml-3 text-sm font-normal text-gray-400">({filteredProducts.length} items)</span>
              </h2>
            </div>
            
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border border-dashed border-gray-300">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 max-w-xs mx-auto">We couldn't find anything matching your search. Try a different term or category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} addToCart={addToCart} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Storefront;
