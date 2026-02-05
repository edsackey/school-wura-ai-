
import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Search, 
  User, 
  GraduationCap, 
  Bus, 
  Book, 
  Shirt, 
  MoreHorizontal, 
  CheckCircle2, 
  Printer, 
  Loader2,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Globe,
  Receipt,
  Zap,
  FileSpreadsheet,
  QrCode,
  Share2,
  Filter
} from 'lucide-react';

type FeeCategory = 'School Fees' | 'Transport' | 'Books' | 'Uniform' | 'Other';
type POSMode = 'CASHIER' | 'INVOICES';

const PaymentPOS: React.FC = () => {
  const [posMode, setPosMode] = useState<POSMode>('CASHIER');
  const [selectedCategory, setSelectedCategory] = useState<FeeCategory | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [amount, setAmount] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'success'>('idle');
  const [receiptId, setReceiptId] = useState('');

  const students = [
    { id: '1', name: 'Alice Thompson', grade: '10A', roll: '1001' },
    { id: '2', name: 'James Wilson', grade: '10A', roll: '1002' },
    { id: '3', name: 'Sarah Parker', grade: '11B', roll: '1120' },
  ];

  const categories = [
    { name: 'School Fees', icon: GraduationCap, color: 'bg-indigo-500', amount: 1200 },
    { name: 'Transport', icon: Bus, color: 'bg-emerald-500', amount: 150 },
    { name: 'Books', icon: Book, color: 'bg-amber-500', amount: 85 },
    { name: 'Uniform', icon: Shirt, color: 'bg-pink-500', amount: 120 },
    { name: 'Other', icon: MoreHorizontal, color: 'bg-slate-500', amount: 0 },
  ];

  const invoices = [
    { id: 'INV-2024-001', student: 'Alice Thompson', date: '2024-05-15', amount: 1200, status: 'Paid', type: 'Tuition' },
    { id: 'INV-2024-002', student: 'James Wilson', date: '2024-05-18', amount: 450, status: 'Pending', type: 'Transport' },
    { id: 'INV-2024-003', student: 'Sarah Parker', date: '2024-05-20', amount: 85, status: 'Overdue', type: 'Books' },
  ];

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setReceiptId(`RCP-${Math.random().toString(36).substring(7).toUpperCase()}`);
    setPaymentStatus('success');
    setIsProcessing(false);
    
    // Dispatch ledger update
    window.dispatchEvent(new CustomEvent('abena:ledger', { 
       detail: { 
          description: `${selectedCategory} Payment - ${selectedStudent.name}`, 
          amount: parseFloat(amount), 
          lang: 'EN' 
       } 
    }));
  };

  const handleReset = () => {
    setSelectedCategory(null);
    setSelectedStudent(null);
    setAmount('');
    setPaymentStatus('idle');
  };

  if (paymentStatus === 'success') {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 animate-in fade-in zoom-in-95">
        <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-100">
          <div className="p-16 text-center bg-indigo-600 text-white relative">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-lg">
              <CheckCircle2 size={56} className="text-white" />
            </div>
            <h2 className="text-4xl font-black mb-2 tracking-tighter">Payment Confirmed</h2>
            <p className="opacity-80 font-bold uppercase tracking-widest text-xs">Settled via Interop Hub</p>
            <Zap className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 rotate-12" />
          </div>
          
          <div className="p-12">
            <div className="space-y-6 mb-10">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Transaction ID</span>
                <span className="font-mono font-black text-slate-800">{receiptId}</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Student</span>
                <span className="font-black text-slate-800">{selectedStudent?.name}</span>
              </div>
              <div className="flex justify-between items-center pt-4">
                <span className="text-xl font-black text-slate-800 tracking-tighter">Total Amount</span>
                <span className="text-4xl font-black text-indigo-600 tracking-tighter">₵{parseFloat(amount).toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => window.print()} className="py-5 bg-slate-50 text-slate-700 rounded-3xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-100 transition-all">
                <Printer size={18} /> Print Receipt
              </button>
              <button onClick={handleReset} className="py-5 bg-indigo-600 text-white rounded-3xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-2xl shadow-indigo-100 hover:scale-105 transition-all">
                New Transaction
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Payment Terminal</h2>
          <p className="text-slate-500 font-medium mt-1">Cashier & Invoicing unified for seamless school financial flow.</p>
        </div>
        <div className="flex bg-white p-1 rounded-3xl border border-slate-200 shadow-sm">
          {['CASHIER', 'INVOICES'].map((mode) => (
            <button
              key={mode}
              onClick={() => setPosMode(mode as POSMode)}
              className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all ${
                posMode === mode ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {posMode === 'CASHIER' ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
              <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xs font-black">01</div>
                Identify Student
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-indigo-600 transition-colors" size={20} />
                  <input 
                    type="text" 
                    placeholder="Scan ID or Search Student..." 
                    className="w-full pl-16 pr-6 py-6 bg-slate-50 border-none rounded-[2rem] text-lg font-bold focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-300"
                  />
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {students.map(s => (
                    <button 
                      key={s.id}
                      onClick={() => setSelectedStudent(s)}
                      className={`shrink-0 flex items-center gap-4 px-6 py-4 rounded-[2rem] border transition-all ${
                        selectedStudent?.id === s.id 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-2xl scale-105' 
                          : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-300'
                      }`}
                    >
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${s.id}`} className="w-10 h-10 rounded-full bg-slate-100 p-0.5" alt="" />
                      <div className="text-left">
                        <p className="text-sm font-black leading-tight">{s.name}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Grade {s.grade}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
              <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xs font-black">02</div>
                Select Fee Category
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setSelectedCategory(cat.name as FeeCategory);
                      if (cat.amount > 0) setAmount(cat.amount.toString());
                    }}
                    className={`flex flex-col items-center p-8 rounded-[3rem] border-2 transition-all group ${
                      selectedCategory === cat.name 
                        ? 'border-indigo-600 bg-indigo-50/20 shadow-xl scale-105' 
                        : 'border-slate-50 bg-white hover:border-indigo-200 shadow-sm'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-white mb-6 shadow-2xl ${cat.color} group-hover:scale-110 transition-transform`}>
                      <cat.icon size={28} />
                    </div>
                    <span className="text-[10px] font-black text-slate-800 text-center uppercase tracking-widest">
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
              <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xs font-black">03</div>
                Enter Amount
              </h3>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative flex-1 w-full">
                  <span className="absolute left-8 top-1/2 -translate-y-1/2 text-5xl font-black text-slate-200 tracking-tighter">₵</span>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00" 
                    className="w-full pl-20 pr-10 py-10 bg-slate-50 border-none rounded-[3rem] text-7xl font-black text-slate-900 focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-100"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
                  {[50, 100, 500, 1000].map(val => (
                    <button 
                      key={val}
                      onClick={() => setAmount(val.toString())}
                      className="px-6 py-4 bg-slate-100 hover:bg-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 transition-all active:scale-95"
                    >
                      +₵{val}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-900 p-10 rounded-[4rem] text-white shadow-2xl min-h-[500px] flex flex-col relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[100px] rounded-full"></div>
               <div className="relative z-10 flex-1">
                 <h3 className="text-xl font-black mb-10 flex items-center gap-3">
                   <div className="w-10 h-10 bg-white/10 text-indigo-400 rounded-xl flex items-center justify-center text-xs font-black">04</div>
                   Checkout Summary
                 </h3>

                 {selectedStudent ? (
                    <div className="bg-white/5 p-6 rounded-[2rem] flex items-center gap-6 border border-white/10 mb-8">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedStudent.id}`} className="w-16 h-16 rounded-full bg-indigo-500/20" alt="" />
                       <div>
                          <p className="text-[10px] font-black uppercase text-indigo-400 tracking-widest mb-1">Payer Details</p>
                          <p className="text-lg font-black">{selectedStudent.name}</p>
                       </div>
                    </div>
                 ) : (
                    <div className="p-8 rounded-[2rem] border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-slate-500 mb-8 text-center">
                       <User size={32} className="mb-4 opacity-20" />
                       <p className="text-xs font-bold uppercase tracking-widest">Select Student</p>
                    </div>
                 )}

                 <div className="space-y-6 pt-6 border-t border-white/10">
                    <div className="flex justify-between items-center text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                       <span>Fee Type</span>
                       <span className="text-white">{selectedCategory || 'Not Selected'}</span>
                    </div>
                    <div className="flex justify-between items-center text-2xl font-black text-slate-500 tracking-tighter">
                       <span className="text-[10px] uppercase text-slate-400 tracking-widest">Grand Total</span>
                       <span className="text-white">₵{parseFloat(amount || '0').toFixed(2)}</span>
                    </div>
                 </div>
               </div>

               <div className="mt-12 pt-10 border-t border-white/10 relative z-10">
                  <button 
                    disabled={!selectedStudent || !selectedCategory || !amount || isProcessing}
                    onClick={handleProcessPayment}
                    className="w-full py-8 bg-indigo-600 text-white rounded-[2.5rem] font-black text-2xl shadow-2xl shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-30 disabled:shadow-none transition-all flex items-center justify-center gap-4 group"
                  >
                    {isProcessing ? (
                      <Loader2 className="animate-spin" size={32} />
                    ) : (
                      <>
                        Settle Payment
                        <ChevronRight size={24} className="group-hover:translate-x-2 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] font-black uppercase tracking-widest text-slate-500 mt-6 flex items-center justify-center gap-2">
                     <ShieldCheck size={12} className="text-emerald-500" /> Mojaloop Settlement Grid Active
                  </p>
               </div>
            </div>

            <div className="bg-indigo-100 p-8 rounded-[3rem] flex items-center gap-6 overflow-hidden relative group">
               <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-indigo-600 shadow-xl group-hover:scale-110 transition-all">
                  <Smartphone size={32} />
               </div>
               <div>
                  <h4 className="font-black text-slate-800 text-lg">Sika Pay Ready</h4>
                  <p className="text-xs font-medium text-slate-500 leading-tight">Prompting parents via MoMo... Interoperability switch status: OK.</p>
               </div>
               <Globe className="absolute -right-8 -bottom-8 w-32 h-32 text-indigo-200 opacity-30 rotate-12" />
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-8">
           <div className="grid grid-cols-1 gap-6">
              <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 items-center">
                <div className="relative flex-1 w-full group">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-indigo-600" size={20} />
                  <input 
                    type="text" 
                    placeholder="Search invoices by ID, student, or parent..." 
                    className="w-full pl-16 pr-8 py-6 bg-slate-50 border-none rounded-[2rem] font-bold focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-300"
                  />
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button className="p-5 bg-white border border-slate-100 rounded-[1.5rem] text-slate-400 hover:bg-slate-50 shadow-sm"><Filter size={24} /></button>
                  <button className="flex-1 md:flex-none px-8 py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:scale-105 transition-all">
                     Bulk Dispatch
                  </button>
                </div>
              </div>

              {invoices.map(invoice => (
                <div key={invoice.id} className="bg-white p-10 rounded-[3rem] border border-slate-100 hover:border-indigo-500 hover:shadow-2xl transition-all group flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="flex items-center gap-8">
                    <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-2xl ${
                        invoice.status === 'Paid' ? 'bg-emerald-100 text-emerald-600' : 
                        invoice.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-rose-100 text-rose-600'
                    }`}>
                        <FileSpreadsheet size={40} />
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                           <span className="text-2xl font-black text-slate-900 tracking-tighter">{invoice.id}</span>
                           <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3 py-1 bg-slate-50 rounded-lg">{invoice.type}</span>
                        </div>
                        <p className="text-sm font-bold text-slate-400">Student: <span className="text-slate-800 font-black">{invoice.student}</span></p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-12">
                    <div className="text-left lg:text-right">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Issue Date</p>
                        <p className="text-sm font-black text-slate-700">{invoice.date}</p>
                    </div>
                    <div className="text-left lg:text-right">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Total Due</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter">₵{invoice.amount}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        {invoice.status === 'Paid' ? <CheckCircle2 className="text-emerald-500" size={24} /> : 
                        invoice.status === 'Pending' ? <Zap className="text-amber-500" size={24} /> : 
                        <Smartphone className="text-rose-500" size={24} />}
                        <span className={`text-xs font-black uppercase tracking-widest ${
                          invoice.status === 'Paid' ? 'text-emerald-600' : 
                          invoice.status === 'Pending' ? 'text-amber-600' : 'text-rose-600'
                        }`}>{invoice.status}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t lg:border-none pt-6 lg:pt-0">
                    <button className="flex-1 lg:flex-none p-5 bg-slate-50 text-slate-500 rounded-[1.5rem] hover:bg-indigo-600 hover:text-white transition-all"><Printer size={24} /></button>
                    <button className="flex-1 lg:flex-none p-5 bg-slate-50 text-slate-500 rounded-[1.5rem] hover:bg-indigo-600 hover:text-white transition-all"><QrCode size={24} /></button>
                    <button className="flex-1 lg:flex-none p-5 bg-slate-50 text-slate-500 rounded-[1.5rem] hover:bg-indigo-600 hover:text-white transition-all"><Share2 size={24} /></button>
                  </div>
                </div>
              ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default PaymentPOS;
