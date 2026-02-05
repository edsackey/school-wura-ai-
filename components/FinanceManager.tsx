
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  PieChart as PieChartIcon, 
  ArrowUpRight, 
  ArrowDownRight, 
  ArrowDownLeft,
  Filter, 
  Download, 
  ChevronRight,
  Landmark,
  Calculator,
  History,
  Zap,
  LayoutGrid,
  Languages,
  Plus,
  BookOpen,
  Receipt,
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Globe,
  Database,
  ArrowRightLeft
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { LedgerEntry } from '../types';

type FinanceTab = 'overview' | 'coa' | 'journal' | 'banking' | 'reports';

interface Account {
  code: string;
  name: string;
  type: 'Asset' | 'Liability' | 'Equity' | 'Income' | 'Expense';
  balance: number;
  status: 'Active' | 'Inactive';
  parent?: string;
}

const FinanceManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FinanceTab>('overview');
  const [ledger, setLedger] = useState<LedgerEntry[]>([
    { id: 'TX-1001', date: '15 May, 2024', description: 'Tuition Fees - Term 3 (A. Thompson)', lang: 'EN', debit: 0, credit: 1200, account: 'Tuition Income', branch: 'Accra North', status: 'Reconciled' },
    { id: 'TX-1002', date: '15 May, 2024', description: 'Office Supplies Purchase', descriptionLocal: 'Laboratory nneɛma tɔ', lang: 'TWI', debit: 250, credit: 0, account: 'General Expense', branch: 'Accra North', status: 'Pending' },
    { id: 'TX-1003', date: '14 May, 2024', description: 'Mojaloop Settlement - Merchant Push', lang: 'EN', debit: 0, credit: 4500, account: 'Bank (Operating)', branch: 'Global Hub', status: 'Reconciled' },
    { id: 'TX-1004', date: '14 May, 2024', description: 'Uniform Sale - Junior Secondary', descriptionLocal: 'Uniform sika - JHS', lang: 'TWI', debit: 0, credit: 150, account: 'Store Income', branch: 'Accra North', status: 'Reconciled' },
  ]);

  const coa: Account[] = [
    { code: '1000', name: 'CURRENT ASSETS', type: 'Asset', balance: 867400, status: 'Active' },
    { code: '1001', name: 'Cash on Hand', type: 'Asset', balance: 25400, status: 'Active', parent: '1000' },
    { code: '1005', name: 'Bank (Operating) - Fidelity', type: 'Asset', balance: 842000, status: 'Active', parent: '1000' },
    { code: '2000', name: 'LIABILITIES', type: 'Liability', balance: 12500, status: 'Active' },
    { code: '2001', name: 'Accounts Payable', type: 'Liability', balance: 12500, status: 'Active', parent: '2000' },
    { code: '3000', name: 'EQUITY', type: 'Equity', balance: 650000, status: 'Active' },
    { code: '3001', name: 'Retained Earnings', type: 'Equity', balance: 650000, status: 'Active', parent: '3000' },
    { code: '4000', name: 'OPERATING INCOME', type: 'Income', balance: 1245890, status: 'Active' },
    { code: '4001', name: 'Tuition Income', type: 'Income', balance: 1245890, status: 'Active', parent: '4000' },
    { code: '5000', name: 'OPERATING EXPENSES', type: 'Expense', balance: 462400, status: 'Active' },
    { code: '5001', name: 'Staff Salaries', type: 'Expense', balance: 450000, status: 'Active', parent: '5000' },
    { code: '5005', name: 'Utility Expenses', type: 'Expense', balance: 12400, status: 'Active', parent: '5000' },
  ];

  const chartData = [
    { name: 'Jan', revenue: 450000, expenses: 320000 },
    { name: 'Feb', revenue: 520000, expenses: 310000 },
    { name: 'Mar', revenue: 480000, expenses: 380000 },
    { name: 'Apr', revenue: 610000, expenses: 420000 },
    { name: 'May', revenue: 590000, expenses: 390000 },
    { name: 'Jun', revenue: 680000, expenses: 450000 },
  ];

  useEffect(() => {
    const handleLedgerUpdate = (e: any) => {
      const { description, amount, lang } = e.detail;
      const newEntry: LedgerEntry = {
        id: `TX-${Math.floor(Math.random()*10000)}`,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        description: lang === 'EN' ? description : `Voice Recorded: ${description.substring(0, 30)}...`,
        descriptionLocal: lang !== 'EN' ? description : undefined,
        lang: lang as any,
        debit: amount < 0 ? Math.abs(amount) : 0,
        credit: amount > 0 ? amount : 0,
        account: 'General Clearing',
        branch: 'AI Digital Terminal',
        status: 'Draft'
      };
      setLedger(prev => [newEntry, ...prev]);
    };

    window.addEventListener('abena:ledger', handleLedgerUpdate);
    return () => window.removeEventListener('abena:ledger', handleLedgerUpdate);
  }, []);

  const getLangBadge = (lang?: string) => {
    switch(lang) {
      case 'TWI': return <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded-md text-[8px] font-black border border-amber-200">TWI</span>;
      case 'HAUSA': return <span className="px-2 py-0.5 bg-rose-100 text-rose-700 rounded-md text-[8px] font-black border border-rose-200">HAUSA</span>;
      case 'EN': return <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-md text-[8px] font-black border border-indigo-200">ENG</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      {/* Header with Switcher */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Finance Hub</h2>
          <p className="text-slate-500 font-medium mt-1 flex items-center gap-2">
            <Landmark size={16} className="text-indigo-600" /> 
            BigCapital Double-Entry Engine • Mojaloop Banking Rails Active
          </p>
        </div>
        <div className="flex bg-white p-1.5 rounded-[2rem] border border-slate-200 shadow-sm overflow-x-auto scrollbar-hide max-w-full">
          {(['overview', 'coa', 'journal', 'banking', 'reports'] as FinanceTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeTab === tab ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {tab === 'coa' ? 'Chart of Accounts' : tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <div className="bg-indigo-600 p-8 rounded-[3.5rem] text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
              <div className="relative z-10">
                <Wallet size={32} className="text-indigo-200 mb-6" />
                <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest">Net Financial Position</p>
                <p className="text-4xl font-black mt-2 tracking-tighter">₵1,245,890.00</p>
                <div className="mt-8 flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10">
                    <TrendingUp size={12} className="text-emerald-300" /> +12.4% Fiscal Growth
                  </div>
                </div>
              </div>
              <TrendingUp className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 rotate-12 group-hover:rotate-45 transition-all duration-1000" />
            </div>

            <div className="bg-white p-8 rounded-[3.5rem] border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all border-b-4 border-b-emerald-500 group">
              <div className="flex justify-between items-center mb-6">
                <TrendingUp size={32} className="text-emerald-500 group-hover:scale-110 transition-transform" />
                <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center">
                   <ArrowUpRight size={18} className="text-emerald-600" />
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Gross Revenue (YTD)</p>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">₵184,200.45</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[3.5rem] border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all border-b-4 border-b-rose-500 group">
              <div className="flex justify-between items-center mb-6">
                <TrendingDown size={32} className="text-rose-500 group-hover:scale-110 transition-transform" />
                <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center">
                   <ArrowDownLeft size={18} className="text-rose-600" />
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Operating Burn</p>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">₵42,550.12</p>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
              <Landmark size={32} className="text-indigo-400 mb-6" />
              <div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Settlement Rails</p>
                <p className="text-2xl font-black tracking-tighter">Fidelity Hub OK</p>
                <div className="mt-2 flex items-center gap-2">
                   <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
                   <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Mojaloop Interop Live</span>
                </div>
              </div>
              <Globe className="absolute -right-12 -bottom-12 w-48 h-48 text-white/5 animate-spin-slow" />
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-10">
                 <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Fiscal Performance Matrix</h3>
                 <div className="flex gap-2 bg-slate-50 p-1 rounded-2xl border border-slate-100">
                    <button className="px-4 py-2 bg-white text-indigo-600 rounded-xl text-[9px] font-black uppercase shadow-sm border border-slate-100">Revenue</button>
                    <button className="px-4 py-2 text-slate-400 rounded-xl text-[9px] font-black uppercase">Expenses</button>
                 </div>
              </div>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} />
                    <Tooltip 
                      contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.2)'}} 
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={5} fillOpacity={1} fill="url(#colorRevenue)" />
                    <Area type="monotone" dataKey="expenses" stroke="#cbd5e1" strokeWidth={2} fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm flex flex-col">
              <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">System Reconciliation</h3>
              <div className="space-y-6 flex-1">
                 {[
                   { icon: ShieldCheck, label: 'Ledger Integrity', color: 'text-emerald-500', bg: 'bg-emerald-50', msg: 'Double-entry balance verified' },
                   { icon: Database, label: 'Cloud Sync', color: 'text-indigo-600', bg: 'bg-indigo-50', msg: 'Nodes synced across 3 clusters' },
                   { icon: ArrowRightLeft, label: 'Mojaloop Switch', color: 'text-amber-500', bg: 'bg-amber-50', msg: 'Instant settlement switch: OK' }
                 ].map((item, idx) => (
                    <div key={idx} className={`${item.bg} p-6 rounded-[2.5rem] border border-slate-100 flex items-center gap-4 group hover:scale-[1.02] transition-all`}>
                       <item.icon className={item.color} size={28} />
                       <div>
                          <p className="text-[10px] font-black uppercase text-slate-400">{item.label}</p>
                          <p className="text-sm font-bold text-slate-800">{item.msg}</p>
                       </div>
                    </div>
                 ))}
              </div>
              <button className="mt-8 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3">
                 <History size={18} /> Deep Audit Protocol
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'coa' && (
        <div className="bg-white rounded-[4rem] border border-slate-100 shadow-sm overflow-hidden animate-in slide-in-from-bottom-6 duration-500">
           <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center bg-slate-50/30 gap-6">
              <div>
                 <h3 className="text-3xl font-black text-slate-900 flex items-center gap-3 tracking-tighter">
                    <BookOpen className="text-indigo-600" /> Chart of Accounts
                 </h3>
                 <p className="text-slate-400 text-sm font-medium">Standardised accounting structure with hierarchical mapping.</p>
              </div>
              <button className="bg-indigo-600 text-white px-10 py-4 rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-indigo-100 hover:scale-105 transition-all flex items-center gap-3">
                 <Plus size={20} /> New Category
              </button>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                   <tr className="bg-white border-b border-slate-100">
                      <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Account ID</th>
                      <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Entity Name</th>
                      <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Category</th>
                      <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Running Balance</th>
                      <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                   {coa.map((account) => (
                      <tr key={account.code} className={`hover:bg-slate-50/50 transition-colors ${!account.parent ? 'bg-slate-50/20' : ''}`}>
                         <td className={`px-10 py-6 font-mono font-black ${!account.parent ? 'text-indigo-600' : 'text-slate-400 pl-16'}`}>
                            {account.code}
                         </td>
                         <td className={`px-10 py-6 font-black ${!account.parent ? 'text-slate-900 text-lg' : 'text-slate-600 pl-16 text-sm'}`}>
                            {account.name}
                         </td>
                         <td className="px-10 py-6">
                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                               account.type === 'Asset' ? 'bg-blue-100 text-blue-700' :
                               account.type === 'Liability' ? 'bg-rose-100 text-rose-700' :
                               account.type === 'Income' ? 'bg-emerald-100 text-emerald-700' :
                               'bg-slate-100 text-slate-700'
                            }`}>
                               {account.type}
                            </span>
                         </td>
                         <td className="px-10 py-6 text-right font-mono font-black text-slate-800">
                            ₵{account.balance.toLocaleString('en-GH', { minimumFractionDigits: 2 })}
                         </td>
                         <td className="px-10 py-6 text-center">
                            <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-100">
                               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_5px_#10b981]"></div> {account.status}
                            </span>
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
           </div>
        </div>
      )}

      {activeTab === 'journal' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-6 duration-700">
           <div className="bg-slate-900 p-16 rounded-[4.5rem] text-white flex flex-col md:flex-row justify-between items-center relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                 <h3 className="text-4xl font-black tracking-tighter mb-4">Double-Entry Journal</h3>
                 <p className="text-slate-400 font-medium text-lg leading-relaxed">AI-detected entries with bilingual language tagging (English/Twi).</p>
                 <div className="flex items-center gap-4 mt-8">
                    <div className="flex items-center gap-2 bg-indigo-500/20 px-4 py-2 rounded-2xl border border-indigo-500/30">
                       <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                       <span className="text-[10px] font-black uppercase text-indigo-100 tracking-[0.2em]">Voice Hub Listening</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-2xl border border-white/10">
                       <Languages className="text-indigo-400" size={16} />
                       <span className="text-[10px] font-black uppercase text-white tracking-[0.2em]">Multi-Lingual Mode</span>
                    </div>
                 </div>
              </div>
              <button className="relative z-10 bg-white text-slate-900 px-12 py-5 rounded-[2.5rem] font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-3xl hover:bg-slate-50 mt-10 md:mt-0 flex items-center gap-3">
                 <Calculator size={20} /> Adjust Manual Entry
              </button>
              <FileText className="absolute -right-16 -bottom-16 w-80 h-80 text-white/5 rotate-12" />
           </div>

           <div className="bg-white rounded-[4rem] border border-slate-100 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead>
                   <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest">Entry Date</th>
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest">Description & Lang Tag</th>
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Debit</th>
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Credit</th>
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest text-center">Protocol Ref</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                   {ledger.map((entry) => (
                      <tr key={entry.id} className="hover:bg-slate-50/50 transition-colors group">
                         <td className="px-10 py-10 text-sm font-black text-slate-400">{entry.date}</td>
                         <td className="px-10 py-10">
                            <div className="flex flex-col gap-3">
                               <div className="flex items-center gap-4">
                                  {getLangBadge(entry.lang)}
                                  <p className="font-black text-slate-800 text-lg leading-tight">{entry.description}</p>
                               </div>
                               {entry.descriptionLocal && (
                                  <div className="flex items-center gap-2 pl-4 border-l-2 border-indigo-100">
                                     <Languages size={14} className="text-indigo-400" />
                                     <p className="text-xs font-bold text-slate-400 italic">"{entry.descriptionLocal}"</p>
                                  </div>
                               )}
                               <p className="text-[9px] font-black uppercase text-indigo-500 tracking-widest">{entry.account}</p>
                            </div>
                         </td>
                         <td className="px-10 py-10 text-right font-mono font-black text-rose-500 text-xl">
                            {entry.debit > 0 ? `₵${entry.debit.toLocaleString('en-GH', { minimumFractionDigits: 2 })}` : '—'}
                         </td>
                         <td className="px-10 py-10 text-right font-mono font-black text-emerald-500 text-xl">
                            {entry.credit > 0 ? `₵${entry.credit.toLocaleString('en-GH', { minimumFractionDigits: 2 })}` : '—'}
                         </td>
                         <td className="px-10 py-10 text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                               <span className="text-[10px] font-black tracking-widest">{entry.id}</span>
                               <CheckCircle2 size={16} className="text-emerald-500 group-hover:text-white" />
                            </div>
                         </td>
                      </tr>
                   ))}
                </tbody>
              </table>
           </div>
        </div>
      )}

      {activeTab === 'banking' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 animate-in slide-in-from-bottom-6 duration-700">
           <div className="bg-white p-14 rounded-[4.5rem] border border-slate-100 shadow-2xl relative overflow-hidden group">
              <div className="flex justify-between items-start mb-16">
                 <div className="w-24 h-24 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-3xl group-hover:rotate-6 transition-transform">
                    <Landmark size={48} />
                 </div>
                 <div className="text-right">
                    <span className="bg-emerald-100 text-emerald-700 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-200">System Link Active</span>
                 </div>
              </div>
              <h3 className="text-4xl font-black tracking-tighter mb-4">Bank Registry</h3>
              <p className="text-slate-500 font-medium mb-12 leading-relaxed text-xl">Fidelity Bank Ghana Operating Account. Fully integrated with system-wide cashflow projections.</p>
              
              <div className="space-y-6">
                 {[
                   { label: 'Beneficiary', value: 'EduCat School Trust (Main)' },
                   { label: 'Settlement Account', value: 'GH24 FIDL 0000 1234 5678' },
                   { label: 'Currency Rails', value: 'GHANA CEDI (GHS / ₵)' }
                 ].map((row, i) => (
                    <div key={i} className="flex justify-between py-5 border-b border-slate-100 last:border-0">
                       <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{row.label}</span>
                       <span className="text-sm font-black text-slate-900">{row.value}</span>
                    </div>
                 ))}
              </div>

              <div className="mt-14 flex gap-6">
                 <button className="flex-1 py-6 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl">Bank Reconciliation</button>
                 <button className="flex-1 py-6 bg-white border border-slate-200 text-slate-600 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">Direct API Fetch</button>
              </div>
           </div>

           <div className="bg-indigo-900 p-14 rounded-[4.5rem] text-white shadow-3xl relative overflow-hidden group">
              <div className="flex justify-between items-start mb-16">
                 <div className="w-24 h-24 bg-white/10 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl">
                    <RefreshCw size={48} className="animate-spin-slow" />
                 </div>
                 <div className="text-right">
                    <span className="bg-indigo-500/50 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10">Mojaloop Enabled</span>
                 </div>
              </div>
              <h3 className="text-4xl font-black tracking-tighter mb-4">Interoperability Bridge</h3>
              <p className="text-indigo-200 font-medium mb-12 leading-relaxed text-xl">Mojaloop Open Payment Switch for real-time settlements from MTN MoMo and Vodafone Cash wallets.</p>
              
              <div className="space-y-6">
                 <div className="bg-white/5 p-8 rounded-[3rem] border border-white/5 backdrop-blur-sm group-hover:bg-white/10 transition-all">
                    <div className="flex justify-between items-center mb-4">
                       <span className="text-[10px] font-black uppercase text-indigo-300 tracking-widest">Digital Settlement Switch</span>
                       <span className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.2em] flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div> Healthy
                       </span>
                    </div>
                    <p className="text-sm font-bold text-indigo-50 leading-relaxed">Bridge is actively listening for peer-to-peer student wallet settlements across national telecom grids.</p>
                 </div>
              </div>

              <Zap className="absolute -right-24 -bottom-24 w-96 h-96 text-white/5 rotate-45 group-hover:rotate-12 transition-all duration-1000" />
           </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 animate-in slide-in-from-bottom-6 duration-700">
           {[
             { title: 'Profit & Loss Statement', desc: 'Detailed fiscal performance breakdown by term.' },
             { title: 'Balance Sheet', desc: 'Snapshot of school assets, liabilities and equity.' },
             { title: 'Bilingual Audit Log', desc: 'Traceability for English, Twi and Hausa voice entries.' },
             { title: 'Cash Flow Analysis', desc: 'Liquidity monitoring for operational sustainability.' },
             { title: 'Tax Liability Report', desc: 'VAT/GRA compliance reporting and automated tagging.' },
             { title: 'Fixed Assets Registry', desc: 'Asset depreciation and procurement tracking.' }
           ].map((report, i) => (
             <button key={i} className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm hover:border-indigo-600 hover:shadow-2xl transition-all group flex flex-col items-start text-left relative overflow-hidden h-full">
                <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all mb-10 shadow-inner group-hover:rotate-6">
                   <FileText size={40} />
                </div>
                <h4 className="text-2xl font-black tracking-tighter mb-4 group-hover:text-indigo-600 transition-colors">{report.title}</h4>
                <p className="text-slate-400 font-medium mb-10 leading-relaxed">{report.desc}</p>
                <div className="mt-auto flex items-center gap-3 text-indigo-600 font-black text-[10px] uppercase tracking-[0.2em]">
                   Run Analytical Core <ChevronRight size={16} className="group-hover:translate-x-3 transition-transform duration-500" />
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>
             </button>
           ))}
        </div>
      )}
      
      <style>{`
        .animate-spin-slow {
          animation: spin 12s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default FinanceManager;
