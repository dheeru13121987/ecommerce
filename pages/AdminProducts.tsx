
import React, { useState } from 'react';
import { Product } from '../types';
import { CATEGORIES } from '../constants';
import { Plus, Edit2, Trash2, Search, Filter, Sparkles, X, Save } from 'lucide-react';
import { gemini } from '../services/geminiService';

interface Props {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const AdminProducts: React.FC<Props> = ({ products, setProducts }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: CATEGORIES[0].name,
    price: 0,
    description: '',
    images: ['https://picsum.photos/seed/new/600/600'],
    brand: '',
    stock: 0
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const generateAiDescription = async () => {
    if (!newProduct.name) return alert('Enter a product name first');
    setIsAiGenerating(true);
    const desc = await gemini.generateProductDescription(
      newProduct.name || '',
      newProduct.category || '',
      [newProduct.brand || 'premium', 'best-seller']
    );
    setNewProduct(prev => ({ ...prev, description: desc }));
    setIsAiGenerating(false);
  };

  const handleSave = () => {
    const fullProduct: Product = {
      ...newProduct as Product,
      id: `p${Date.now()}`,
      rating: 5,
      reviews: 0
    };
    setProducts(prev => [fullProduct, ...prev]);
    setShowAddModal(false);
    setNewProduct({
      name: '',
      category: CATEGORIES[0].name,
      price: 0,
      description: '',
      images: ['https://picsum.photos/seed/new/600/600'],
      brand: '',
      stock: 0
    });
  };

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900 mb-1">Products</h1>
          <p className="text-gray-500">Manage your inventory and product listings.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition"
        >
          <Plus className="w-5 h-5 mr-2" /> Add New Product
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name, ID, or brand..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none p-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition flex items-center justify-center">
              <Filter className="w-5 h-5 mr-2 text-gray-400" />
              <span className="text-sm font-bold">Filters</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Product Info</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Price</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Inventory</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 leading-tight mb-1">{p.name}</p>
                        <p className="text-xs text-gray-400">ID: {p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-bold">{p.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-black text-gray-900">${p.discountPrice || p.price}</p>
                    {p.discountPrice && <p className="text-xs text-gray-400 line-through">${p.price}</p>}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-2 ${p.stock < 20 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                      <span className={`text-sm font-bold ${p.stock < 20 ? 'text-red-600' : 'text-gray-600'}`}>{p.stock} Units</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <button className="p-2 text-gray-400 hover:text-indigo-600 transition"><Edit2 className="w-5 h-5" /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-400 hover:text-red-500 transition"><Trash2 className="w-5 h-5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-black">Add New Product</h2>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-900 transition"><X className="w-6 h-6" /></button>
            </div>
            <div className="p-8 overflow-y-auto space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Product Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition" 
                    placeholder="e.g. Ultra Slim Laptop"
                    value={newProduct.name}
                    onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category</label>
                  <select 
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition"
                    value={newProduct.category}
                    onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                  >
                    {CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Price ($)</label>
                  <input 
                    type="number" 
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition" 
                    placeholder="0.00"
                    value={newProduct.price}
                    onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Stock Units</label>
                  <input 
                    type="number" 
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition" 
                    placeholder="0"
                    value={newProduct.stock}
                    onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Description</label>
                  <button 
                    onClick={generateAiDescription}
                    disabled={isAiGenerating}
                    className="flex items-center text-indigo-600 text-xs font-black hover:underline disabled:opacity-50"
                  >
                    <Sparkles className="w-3 h-3 mr-1" /> {isAiGenerating ? 'Generating...' : 'AI Assist'}
                  </button>
                </div>
                <textarea 
                  rows={4} 
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none" 
                  placeholder="Tell customers about this product..."
                  value={newProduct.description}
                  onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                ></textarea>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end space-x-4">
              <button onClick={() => setShowAddModal(false)} className="px-6 py-3 font-bold text-gray-600">Cancel</button>
              <button onClick={handleSave} className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-100 flex items-center">
                <Save className="w-5 h-5 mr-2" /> Save Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
