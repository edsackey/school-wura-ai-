
import React from 'react';
import { ShoppingBag, Star, Info, Zap, Search } from 'lucide-react';

const SchoolStore: React.FC = () => {
  const products = [
    { id: 1, name: 'EduCat Pro Backpack', price: 45, category: 'Supplies', img: 'https://picsum.photos/seed/bag/200' },
    { id: 2, name: 'Premium School Uniform (Set)', price: 85, category: 'Apparel', img: 'https://picsum.photos/seed/uniform/200' },
    { id: 3, name: 'Scientific Calculator v2', price: 25, category: 'Electronics', img: 'https://picsum.photos/seed/calc/200' },
    { id: 4, name: 'Sports Kit - Emerald House', price: 35, category: 'Apparel', img: 'https://picsum.photos/seed/sports/200' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Campus Store</h2>
          <p className="text-slate-500">Uniforms, books, and educational kits with BigCapital integration.</p>
        </div>
        <div className="flex bg-white rounded-2xl border border-slate-200 p-1 shadow-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="Search store..." className="pl-9 pr-4 py-2 bg-transparent border-none text-sm w-64" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden group hover:border-indigo-500 transition-all hover:shadow-xl">
            <div className="h-48 relative overflow-hidden">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold uppercase text-indigo-600 shadow-sm">
                {product.category}
              </div>
            </div>
            <div className="p-5">
              <h4 className="font-bold text-slate-800 mb-1">{product.name}</h4>
              <div className="flex items-center gap-1 mb-4 text-amber-500">
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} className="text-slate-200" fill="currentColor" />
                <span className="text-[10px] text-slate-400 ml-1">(24 Reviews)</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="font-black text-xl text-slate-800">${product.price}</p>
                <button className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100">
                  <ShoppingBag size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
        <div className="relative z-10 flex-1">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="text-amber-400" size={24} />
            <span className="font-bold uppercase tracking-widest text-indigo-300">EduCat Loyalty Rewards</span>
          </div>
          <h3 className="text-3xl font-black mb-4">Unlock 15% Discount on Yearly Uniform Bundles</h3>
          <p className="text-indigo-200 mb-6 max-w-lg">Parents with 100% attendance records for student fee payments get exclusive early-access to the summer clearance sale.</p>
          <button className="bg-white text-indigo-900 px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-50 transition-all">Check Eligibility</button>
        </div>
        <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center relative shrink-0">
          <ShoppingBag size={80} className="text-white/20" />
          <div className="absolute inset-0 border-4 border-dashed border-white/20 rounded-full animate-spin-slow"></div>
        </div>
      </div>
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default SchoolStore;
