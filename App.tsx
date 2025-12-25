
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShoppingCart, LayoutDashboard, User, Search, Menu, X, Trash2, Plus, Minus, ChevronRight, BarChart3, Package, Users, ShoppingBag, Settings, LogIn, ChevronDown } from 'lucide-react';
import { Product, Category, CartItem, Order, OrderStatus } from './types';
import { CATEGORIES, INITIAL_PRODUCTS, INITIAL_ORDERS } from './constants';
import Storefront from './pages/Storefront';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';

const Navbar = ({ cartCount, toggleCart }: { cartCount: number, toggleCart: () => void }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isAdminView = location.pathname.startsWith('/admin');

  if (isAdminView) return null;

  return (
    <nav className="sticky top-0 z-50 glass-effect border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <ShoppingBag className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">SwiftShop</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-indigo-600 font-medium transition">Home</Link>
            <div className="relative group">
              <button className="flex items-center text-gray-600 hover:text-indigo-600 font-medium group transition">
                Categories <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 w-48 bg-white border border-gray-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 overflow-hidden">
                {CATEGORIES.map(cat => (
                  <Link key={cat.id} to={`/?category=${cat.name}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600">
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/admin" className="text-gray-600 hover:text-indigo-600 font-medium transition">Admin Panel</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-indigo-600 transition">
              <Search className="w-6 h-6" />
            </button>
            <Link to="/cart" className="p-2 text-gray-400 hover:text-indigo-600 transition relative">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-indigo-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button className="md:hidden p-2 text-gray-400" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 py-4 px-4 space-y-4">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-600 font-medium">Home</Link>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Categories</p>
            {CATEGORIES.map(cat => (
              <Link key={cat.id} to={`/?category=${cat.name}`} onClick={() => setIsMobileMenuOpen(false)} className="block pl-2 text-gray-700">
                {cat.name}
              </Link>
            ))}
          </div>
          <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="block text-indigo-600 font-medium">Admin Panel</Link>
        </div>
      )}
    </nav>
  );
};

const AdminSidebar = () => {
  const location = useLocation();
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Package, label: 'Products', path: '/admin/products' },
    { icon: ShoppingBag, label: 'Orders', path: '/admin/orders' },
    { icon: Users, label: 'Customers', path: '/admin/customers' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
        <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center">
          <BarChart3 className="text-white w-5 h-5" />
        </div>
        <span className="text-white font-bold text-lg">SwiftAdmin</span>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center space-x-3 p-3 rounded-lg transition ${
                isActive ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <Link to="/" className="flex items-center space-x-3 p-3 text-slate-400 hover:text-white transition">
          <ChevronRight className="w-5 h-5 rotate-180" />
          <span>Exit Admin</span>
        </Link>
      </div>
    </div>
  );
};

const Footer = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-white border-t border-gray-200 mt-20 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-gray-900 mb-4">SwiftShop</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Revolutionizing your shopping experience with the power of technology and AI.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Shop</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="/?category=Electronics">Electronics</Link></li>
            <li><Link to="/?category=Fashion">Fashion</Link></li>
            <li><Link to="/?category=Home">Home & Living</Link></li>
            <li><Link to="/?category=Beauty">Beauty</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="#">Help Center</Link></li>
            <li><Link to="#">Order Tracking</Link></li>
            <li><Link to="#">Return Policy</Link></li>
            <li><Link to="#">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Connect</h3>
          <div className="flex space-x-4">
            <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
            <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
            <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
        &copy; 2024 SwiftShop Inc. All rights reserved.
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('swiftshop_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  useEffect(() => {
    localStorage.setItem('swiftshop_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar cartCount={cartCount} toggleCart={() => {}} />
        <main className="flex-grow flex">
          <Routes>
            <Route path="/" element={<Storefront products={products} addToCart={addToCart} />} />
            <Route path="/product/:id" element={<ProductDetail products={products} addToCart={addToCart} />} />
            <Route path="/cart" element={<Cart cart={cart} updateQuantity={updateCartQuantity} remove={removeFromCart} />} />
            <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} onOrderComplete={addOrder} />} />
            
            <Route path="/admin/*" element={
              <div className="flex w-full">
                <AdminSidebar />
                <div className="flex-1 overflow-auto bg-gray-50 min-h-screen">
                  <Routes>
                    <Route path="/" element={<AdminDashboard products={products} orders={orders} />} />
                    <Route path="/products" element={<AdminProducts products={products} setProducts={setProducts} />} />
                    <Route path="/orders" element={<AdminOrders orders={orders} updateStatus={updateOrderStatus} />} />
                    <Route path="/customers" element={<div className="p-8">Customer Management (Coming Soon)</div>} />
                    <Route path="/settings" element={<div className="p-8">Store Settings (Coming Soon)</div>} />
                  </Routes>
                </div>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
