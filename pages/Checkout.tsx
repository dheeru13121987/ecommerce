
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItem, Order, OrderStatus } from '../types';
import { CheckCircle2, ChevronLeft, CreditCard, Banknote, Truck, ShieldCheck } from 'lucide-react';

interface Props {
  cart: CartItem[];
  clearCart: () => void;
  onOrderComplete: (order: Order) => void;
}

const Checkout: React.FC<Props> = ({ cart, clearCart, onOrderComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'Online' | 'COD'>('Online');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
  const total = subtotal + (subtotal > 100 ? 0 : 15) + (subtotal * 0.08);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 900000) + 100000}`,
      items: cart,
      total,
      status: OrderStatus.PENDING,
      date: new Date().toISOString().split('T')[0],
      customer: {
        name: formData.name,
        email: formData.email,
        address: `${formData.address}, ${formData.city}, ${formData.zip}`,
      },
      paymentMethod,
    };
    onOrderComplete(newOrder);
    clearCart();
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="flex-grow flex flex-col items-center justify-center p-8 bg-white text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 animate-bounce">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-gray-500 max-w-md mb-10 leading-relaxed text-lg">
          Thank you for choosing SwiftShop. Your order is being processed and we'll send you an email confirmation shortly.
        </p>
        <div className="bg-gray-50 border border-gray-100 p-6 rounded-3xl mb-12 w-full max-w-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Your Order ID</p>
          <p className="text-2xl font-black text-indigo-600">#{Math.floor(Math.random() * 900000) + 100000}</p>
        </div>
        <Link 
          to="/" 
          className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition shadow-xl shadow-indigo-100"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <Link to="/cart" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Cart
          </Link>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-10">Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Shipping Info */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">1</div>
                <h2 className="text-2xl font-bold">Shipping Information</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-500">Full Name</label>
                  <input 
                    required 
                    className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition" 
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-500">Email Address</label>
                  <input 
                    required 
                    type="email"
                    className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition" 
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-sm font-bold text-gray-500">Street Address</label>
                  <input 
                    required 
                    className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition" 
                    placeholder="Enter street and house number"
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-500">City</label>
                  <input 
                    required 
                    className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition" 
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-500">ZIP Code</label>
                  <input 
                    required 
                    className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 outline-none transition" 
                    placeholder="Postal code"
                    value={formData.zip}
                    onChange={e => setFormData({ ...formData, zip: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">2</div>
                <h2 className="text-2xl font-bold">Payment Method</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button 
                  type="button"
                  onClick={() => setPaymentMethod('Online')}
                  className={`p-6 rounded-3xl border-2 flex items-center space-x-4 transition-all duration-300 ${paymentMethod === 'Online' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${paymentMethod === 'Online' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900">Online Payment</p>
                    <p className="text-xs text-gray-500">UPI, Cards, Netbanking</p>
                  </div>
                </button>
                <button 
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-6 rounded-3xl border-2 flex items-center space-x-4 transition-all duration-300 ${paymentMethod === 'COD' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${paymentMethod === 'COD' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    <Banknote className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900">Cash on Delivery</p>
                    <p className="text-xs text-gray-500">Pay when you receive</p>
                  </div>
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-black text-xl hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition transform active:scale-95"
            >
              Complete Order • ${total.toFixed(2)}
            </button>
          </form>
        </div>

        {/* Sidebar Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 max-h-60 overflow-y-auto mb-6 pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-3">
                    <span className="w-5 h-5 bg-gray-100 rounded text-[10px] flex items-center justify-center font-bold">{item.quantity}</span>
                    <span className="text-gray-600 truncate max-w-[150px]">{item.name}</span>
                  </div>
                  <span className="font-bold text-gray-900">${((item.discountPrice || item.price) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="pt-6 border-t border-gray-50 space-y-3 mb-8">
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Shipping</span>
                <span>{subtotal > 100 ? 'Free' : '$15.00'}</span>
              </div>
              <div className="flex justify-between text-gray-900 font-black text-xl pt-2">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center text-xs text-green-600 font-bold bg-green-50 p-3 rounded-xl">
                <Truck className="w-4 h-4 mr-2" />
                Fast Shipping Guaranteed
              </div>
              <div className="flex items-center text-xs text-indigo-600 font-bold bg-indigo-50 p-3 rounded-xl">
                <ShieldCheck className="w-4 h-4 mr-2" />
                Secure Encrypted Transaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
