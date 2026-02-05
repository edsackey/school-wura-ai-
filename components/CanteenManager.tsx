
import React, { useState } from 'react';
import { ShoppingCart, Tag, UtensilsCrossed, Package, Plus, Search, ChevronRight } from 'lucide-react';

const CanteenManager: React.FC = () => {
  const [cart, setCart] = useState<{name: string, price: number}[]>([]);

  const menu = [
    { id: 1, name: 'Chicken Pasta', price: 12.50, stock: 45, category: 'Meal', color: 'bg-orange-500' },
    { id: 2, name: 'Garden Salad', price: 8.00, stock: 20, category: 'Healthy', color: 'bg-green-500' },
    { id: 3, name: 'Fresh Fruit Juice', price: 4.50, stock: 120, category: 'Drinks', color: 'bg-yellow-500' },
    { id: 4, name: 'Beef Burger', price: 14.00, stock: 32, category: 'Meal', color: 'bg-red-500' },
    { id: 5, name: 'Yogurt Parfait', price: 6.50, stock: 15, category: 'Snack', color: 'bg-pink-500' },
  ];

  const total = cart.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Canteen Operations</h2>
          <p className="text-slate-500">Inventory, daily menus, and cashless transactions.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm">
            <Package size={18} /> Stock Update
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Menu Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Quick search menu items..." 
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {menu.map((item) => (
              <button 
                key={item.id}
                onClick={() => setCart([...cart, { name: item.name, price: item.price }])}
                className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:border-indigo-500 hover:shadow-md transition-all text-left flex flex-col group"
              >
                <div className={`w-10 h-10 rounded-xl ${item.color} mb-4 flex items-center justify-center text-white`}>
                  <UtensilsCrossed size={20} />
                </div>
                <p className="text-xs font-bold text-indigo-600 uppercase mb-1">{item.category}</p>
                <h4 className="font-bold text-slate-800 text-lg group-hover:text-indigo-600 transition-colors">{item.name}</h4>
                <div className="flex justify-between items-end mt-auto pt-4">
                  <p className="font-mono text-xl font-bold text-slate-700">${item.price.toFixed(2)}</p>
                  <p className={`text-xs font-semibold ${item.stock < 20 ? 'text-red-500' : 'text-slate-400'}`}>
                    {item.stock} left
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* POS Side Panel */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl flex flex-col min-h-[600px]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <ShoppingCart className="text-indigo-600" /> Current Order
            </h3>
            <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold">{cart.length} Items</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 mb-6 pr-2">
            {cart.length > 0 ? (
              cart.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 animate-in slide-in-from-right-2">
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{item.name}</p>
                    <p className="text-xs text-slate-400">Qty: 1</p>
                  </div>
                  <p className="font-mono font-bold text-slate-700">${item.price.toFixed(2)}</p>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center px-4">
                <Tag size={48} className="mb-4 opacity-10" />
                <p className="font-medium">Cart is empty</p>
                <p className="text-sm">Select items from the menu to start a new sale.</p>
              </div>
            )}
          </div>

          <div className="pt-6 border-t-2 border-dashed border-slate-100 space-y-4">
            <div className="flex justify-between items-center text-slate-500">
              <span className="text-sm">Subtotal</span>
              <span className="font-mono">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-slate-500">
              <span className="text-sm">Tax (0%)</span>
              <span className="font-mono">$0.00</span>
            </div>
            <div className="flex justify-between items-center text-xl font-black text-slate-800">
              <span>Total</span>
              <span className="font-mono">${total.toFixed(2)}</span>
            </div>

            <button 
              disabled={cart.length === 0}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2"
            >
              Process Payment <ChevronRight size={20} />
            </button>
            <button 
              onClick={() => setCart([])}
              className="w-full text-slate-400 font-bold py-2 hover:text-red-500 transition-colors"
            >
              Clear Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CanteenManager;
