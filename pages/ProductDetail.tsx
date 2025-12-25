
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';
import { ShoppingCart, Star, ChevronLeft, ShieldCheck, Truck, RefreshCw, Heart, Facebook, Twitter, MessageSquare } from 'lucide-react';

interface Props {
  products: Product[];
  addToCart: (p: Product, q: number) => void;
}

const ProductDetail: React.FC<Props> = ({ products, addToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center p-12">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link to="/" className="text-indigo-600 font-bold hover:underline flex items-center">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Store
        </Link>
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 w-full">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Collection
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm relative">
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            {product.discountPrice && (
              <div className="absolute top-6 left-6 bg-red-500 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
                Special Offer
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition ${activeImage === idx ? 'border-indigo-600 shadow-md' : 'border-transparent hover:border-gray-300'}`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
              {product.brand} | {product.category}
            </span>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
                ))}
                <span className="ml-2 text-sm font-semibold text-gray-900">{product.rating}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <MessageSquare className="w-4 h-4 mr-2" />
                {product.reviews} Customer Reviews
              </div>
              <div className="text-sm font-medium text-green-600">
                In Stock ({product.stock} units)
              </div>
            </div>
          </div>

          <div className="mb-10 p-6 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="flex items-end space-x-3 mb-2">
              <span className="text-4xl font-black text-indigo-600">${product.discountPrice || product.price}</span>
              {product.discountPrice && (
                <span className="text-xl text-gray-400 line-through mb-1">${product.price}</span>
              )}
            </div>
            <p className="text-sm text-gray-500">Inclusive of all taxes</p>
          </div>

          <div className="space-y-6 mb-10">
            <h3 className="font-bold text-gray-900 uppercase text-xs tracking-wider">Product Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-auto space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 py-3 hover:bg-gray-50 transition border-r border-gray-200"
                >
                  -
                </button>
                <span className="px-6 py-3 font-bold text-lg min-w-[3rem] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-4 py-3 hover:bg-gray-50 transition border-l border-gray-200"
                >
                  +
                </button>
              </div>
              <button 
                onClick={() => addToCart(product, quantity)}
                className="flex-1 px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all active:scale-95"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Bag</span>
              </button>
              <button className="p-4 border border-gray-200 rounded-xl hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition">
                <Heart className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100">
              <div className="flex flex-col items-center text-center p-3">
                <ShieldCheck className="w-6 h-6 text-indigo-600 mb-2" />
                <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Authentic</span>
              </div>
              <div className="flex flex-col items-center text-center p-3">
                <Truck className="w-6 h-6 text-indigo-600 mb-2" />
                <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center p-3">
                <RefreshCw className="w-6 h-6 text-indigo-600 mb-2" />
                <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">30-Day Return</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">You May Also Like</h2>
            <Link to="/" className="text-indigo-600 font-semibold hover:underline">See all</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {relatedProducts.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="group block">
                <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4 border border-gray-50 group-hover:shadow-lg transition">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition truncate">{p.name}</h3>
                <span className="text-indigo-600 font-bold">${p.discountPrice || p.price}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
