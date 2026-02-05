
import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Plus, 
  Search, 
  Filter, 
  Printer, 
  Download, 
  Share2, 
  MoreHorizontal, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  QrCode,
  Sparkles,
  FileText
} from 'lucide-react';

const Invoices: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  const invoices = [
    { id: 'INV-2024-001', student: 'Alice Thompson', date: '2024-05-15', amount: 1200, status: 'Paid', type: 'Tuition' },
    { id: 'INV-2024-002', student: 'James Wilson', date: '2024-05-18', amount: 450, status: 'Pending', type: 'Transport' },
    { id: 'INV-2024-003', student: 'Sarah Parker', date: '2024-05-20', amount: 85, status: 'Overdue', type: 'Books' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 flex items-center gap-3">
            <FileSpreadsheet className="text-indigo-600" /> Digital Invoicing
          </h2>
          <p className="text-slate-500 font-medium">Manage automated billing, receipts, and parent disbursements.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
           <button className="flex-1 md:flex-none px-6 py-3 bg-white border border-slate-200 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              <Download size={18} /> Bulk Export
           </button>
           <button 
             onClick={() => setIsGenerating(true)}
             className="flex-1 md:flex-none px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
           >
              <Plus size={18} /> New Invoice
           </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search invoices by ID, student, or parent..." 
            className="w-full pl-12 pr-6 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="p-3 border border-slate-200 rounded-2xl text-slate-500 hover:bg-slate-50"><Filter size={20} /></button>
          <select className="px-6 py-3 bg-slate-50 border-none rounded-2xl text-xs font-black uppercase tracking-widest text-slate-600 focus:ring-2 focus:ring-indigo-500">
            <option>All Status</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Overdue</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
         {invoices.map(invoice => (
           <div key={invoice.id} className="bg-white p-6 rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl transition-all group flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                 <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${
                    invoice.status === 'Paid' ? 'bg-green-100 text-green-600' : 
                    invoice.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'
                 }`}>
                    <FileText size={28} />
                 </div>
                 <div>
                    <div className="flex items-center gap-2 mb-1">
                       <span className="text-lg font-black text-slate-800">{invoice.id}</span>
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 py-0.5 bg-slate-100 rounded-md">{invoice.type}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-500">Student: <span className="text-slate-700">{invoice.student}</span></p>
                 </div>
              </div>

              <div className="flex flex-wrap items-center gap-8">
                 <div className="text-left lg:text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Issue Date</p>
                    <p className="text-sm font-bold text-slate-700">{invoice.date}</p>
                 </div>
                 <div className="text-left lg:text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount Due</p>
                    <p className="text-xl font-black text-slate-800">₵{invoice.amount}</p>
                 </div>
                 <div className="flex items-center gap-2">
                    {invoice.status === 'Paid' ? <CheckCircle2 className="text-green-500" size={18} /> : 
                     invoice.status === 'Pending' ? <Clock className="text-amber-500" size={18} /> : 
                     <AlertCircle className="text-red-500" size={18} />}
                    <span className={`text-xs font-black uppercase tracking-widest ${
                       invoice.status === 'Paid' ? 'text-green-600' : 
                       invoice.status === 'Pending' ? 'text-amber-600' : 'text-red-600'
                    }`}>{invoice.status}</span>
                 </div>
              </div>

              <div className="flex items-center gap-2 border-t lg:border-none pt-4 lg:pt-0">
                 <button className="flex-1 lg:flex-none p-3 bg-slate-50 text-slate-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all"><Printer size={20} /></button>
                 <button className="flex-1 lg:flex-none p-3 bg-slate-50 text-slate-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all"><QrCode size={20} /></button>
                 <button className="flex-1 lg:flex-none p-3 bg-slate-50 text-slate-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all"><Share2 size={20} /></button>
                 <button className="p-3 text-slate-400 hover:bg-slate-50 rounded-2xl transition-all"><MoreHorizontal size={20} /></button>
              </div>
           </div>
         ))}
      </div>

      <div className="bg-indigo-900 p-10 rounded-[3rem] text-white flex flex-col lg:flex-row items-center gap-10 overflow-hidden relative group">
         <div className="relative z-10 flex-1">
            <div className="flex items-center gap-3 mb-6">
               <Sparkles className="text-amber-400" size={28} />
               <span className="text-xs font-black uppercase tracking-[0.3em] text-indigo-300">Abena AI Billing Pro</span>
            </div>
            <h3 className="text-4xl font-black mb-6 tracking-tighter">"Abena, generate invoice for uniform fees."</h3>
            <p className="text-lg text-indigo-200 leading-relaxed font-medium">Use voice commands to instantly create, schedule, and dispatch invoices to parent portals. Integrated with Mojaloop for real-time settlement notification.</p>
         </div>
         <div className="relative shrink-0 flex items-center justify-center">
            <div className="w-48 h-48 bg-white/10 rounded-[3rem] rotate-12 group-hover:rotate-45 transition-all duration-1000 flex items-center justify-center">
               <FileSpreadsheet size={80} className="text-white/20" />
            </div>
            <div className="absolute inset-0 bg-indigo-500/20 blur-[60px] rounded-full animate-pulse"></div>
         </div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 blur-[120px] rounded-full"></div>
      </div>
    </div>
  );
};

export default Invoices;
