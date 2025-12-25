
import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, ChevronLeft } from 'lucide-react';

interface Props {
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  remove: (id: string) => void;
}

const Cart: React.FC<Props> = ({ cart, updateQuantity, remove }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center p-12 text-center bg-gray-50">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
          <ShoppingBag className="w-12 h-12 text-gray-300" />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Your cart is empty</h2>
        <p className="text-gray-500 max-w-sm mb-8">
          It looks like you haven't added any premium essentials to your bag yet. 
          Start exploring our curated collections now.
        </p>
        <Link 
          to="/" 
          className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 w-full">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-12 flex items-center">
        Shopping Bag
        <span className="ml-4 text-sm font-normal text-gray-400 bg-gray-100 px-3 py-1 rounded-full">{cart.length} Items</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Items List */}
        <div className="lg:col-span-8 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-6 group hover:shadow-md transition">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{item.brand}</span>
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.name}</h3>
                  </div>
                  <button 
                    onClick={() => remove(item.id)}
                    className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-end justify-between">
                  <div className="flex items-center bg-gray-50 rounded-xl p-1">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1.5 hover:bg-white rounded-lg transition text-gray-500"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 font-bold text-gray-900">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1.5 hover:bg-white rounded-lg transition text-gray-500"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-right">
                    <span className="block text-xl font-bold text-gray-900">
                      ${((item.discountPrice || item.price) * item.quantity).toFixed(2)}
                    </span>
                    <span className="text-xs text-gray-400">
                      ${(item.discountPrice || item.price)} / unit
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <Link to="/" className="inline-flex items-center text-indigo-600 font-bold mt-4 hover:underline">
            <ChevronLeft className="w-4 h-4 mr-1" /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="bg-indigo-900 rounded-3xl p-8 text-white shadow-xl sticky top-24">
            <h2 className="text-2xl font-bold mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-indigo-200">
                <span>Subtotal</span>
                <span className="text-white font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-indigo-200">
                <span>Estimated Shipping</span>
                <span className="text-white font-medium">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-indigo-200">
                <span>Tax (8%)</span>
                <span className="text-white font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="pt-4 border-t border-indigo-800 flex justify-between items-end">
                <span className="text-lg">Total Amount</span>
                <span className="text-3xl font-black">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-indigo-800/40 border border-indigo-700 p-4 rounded-2xl mb-8">
              <p className="text-xs text-indigo-100 flex items-center">
                <ShoppingBag className="w-4 h-4 mr-2" />
                You are saving <span className="font-bold ml-1">$45.00</span> on this order!
              </p>
            </div>

            <Link 
              to="/checkout"
              className="w-full py-4 bg-white text-indigo-900 rounded-2xl font-black text-center block hover:bg-indigo-50 transition active:scale-95 shadow-lg shadow-indigo-950/20"
            >
              Checkout Now
            </Link>
            
            <div className="mt-8 flex items-center justify-center space-x-4 opacity-50 grayscale hover:grayscale-0 transition duration-300">
               <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] font-bold text-blue-900">VISA</div>
               <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] font-bold text-red-600">MC</div>
               <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] font-bold text-indigo-600">UPI</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
