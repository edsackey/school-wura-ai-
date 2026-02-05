
import React, { useState } from 'react';
import { 
  RefreshCw, 
  ArrowRightLeft, 
  Smartphone, 
  Landmark, 
  Zap, 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  Loader2, 
  TrendingUp,
  Globe,
  ArrowDownLeft,
  ArrowUpRight,
  ShieldAlert,
  CreditCard,
  Network,
  // Added missing ChevronRight icon import
  ChevronRight
} from 'lucide-react';

const MojaloopHub: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'identify' | 'quote' | 'success'>('identify');
  const [transferAmount, setTransferAmount] = useState('50.00');

  const handleNext = async () => {
    setIsProcessing(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsProcessing(false);
    if (step === 'identify') setStep('quote');
    else if (step === 'quote') setStep('success');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Network Status Banner */}
      <div className="bg-indigo-900 p-8 rounded-[3rem] text-white flex flex-col xl:flex-row items-center justify-between gap-8 relative overflow-hidden group">
         <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
               <Network className="text-indigo-400 animate-pulse" size={24} />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-300">Mojaloop Global Interop Grid</span>
            </div>
            <h2 className="text-4xl font-black tracking-tighter mb-2">Interoperable Digital Rails</h2>
            <p className="text-indigo-200 font-medium max-w-xl">Move money instantly between Mobile Money (MTN, Vodafone) and Banks without barriers. Powered by Mojaloop's open-source payment rail.</p>
         </div>
         <div className="flex gap-4 relative z-10 shrink-0">
            <div className="bg-white/10 px-6 py-4 rounded-[2rem] border border-white/10 text-center">
               <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1">Network TPS</p>
               <p className="text-2xl font-black">2,480</p>
            </div>
            <div className="bg-white/10 px-6 py-4 rounded-[2rem] border border-white/10 text-center">
               <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1">Active Nodes</p>
               <p className="text-2xl font-black">242</p>
            </div>
         </div>
         <Globe className="absolute -right-20 -bottom-20 w-80 h-80 text-white/5 rotate-12 group-hover:rotate-45 transition-all duration-1000" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Core Transfer Flow */}
        <div className="xl:col-span-2">
          <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl relative overflow-hidden h-full flex flex-col">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 blur-[120px] rounded-full"></div>
            
            <div className="flex justify-between items-center mb-12">
               <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                  <ArrowRightLeft className="text-indigo-600" /> Push-Transfer Flow
               </h3>
               <div className="flex gap-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className={`w-2.5 h-2.5 rounded-full transition-all ${
                      (i === 1 && step === 'identify') || (i === 2 && step === 'quote') || (i === 3 && step === 'success') 
                        ? 'bg-indigo-600 w-8' 
                        : 'bg-slate-100'
                    }`}></div>
                  ))}
               </div>
            </div>

            <div className="flex-1">
              {step === 'identify' && (
                <div className="space-y-10 animate-in slide-in-from-right-4">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Source Account (Originator)</label>
                      <div className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100 flex items-center justify-between group hover:border-indigo-300 transition-all cursor-pointer">
                         <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-[#FFD700] rounded-3xl flex items-center justify-center shadow-lg shadow-indigo-50">
                               <Smartphone className="text-indigo-900" size={32} />
                            </div>
                            <div>
                               <p className="font-black text-slate-800">MTN Mobile Money</p>
                               <p className="text-xs text-slate-400 font-bold">WALLET ID: +233 24 000 0001</p>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Available Balance</p>
                            <p className="font-black text-slate-800">₵1,420.00</p>
                         </div>
                      </div>
                   </div>

                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Receiver Participant</label>
                      <div className="relative">
                         <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                         <input 
                           type="text" 
                           placeholder="Enter MoMo Number or Bank ID..." 
                           className="w-full pl-16 pr-8 py-8 bg-slate-50 border-none rounded-[2.5rem] text-xl font-bold focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-200"
                         />
                      </div>
                   </div>
                </div>
              )}

              {step === 'quote' && (
                <div className="space-y-10 animate-in slide-in-from-right-4">
                   <div className="bg-indigo-50 p-10 rounded-[3rem] border border-indigo-100 text-center">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-4">You are sending</p>
                      <div className="flex items-center justify-center gap-3 mb-6">
                         <span className="text-4xl font-black text-indigo-300">GHS</span>
                         <input 
                           type="number" 
                           value={transferAmount}
                           onChange={(e) => setTransferAmount(e.target.value)}
                           className="bg-transparent border-none text-7xl font-black text-indigo-900 w-48 text-center focus:ring-0 p-0"
                         />
                      </div>
                      <div className="flex justify-center gap-2">
                        {[50, 100, 500].map(v => (
                          <button key={v} onClick={() => setTransferAmount(v.toString())} className="px-4 py-2 bg-white text-indigo-600 rounded-xl text-xs font-black shadow-sm border border-indigo-100">₵{v}</button>
                        ))}
                      </div>
                   </div>

                   <div className="space-y-6">
                      <div className="flex justify-between items-center px-4">
                         <span className="text-sm font-bold text-slate-500">Service Fee (Interoperability Fee)</span>
                         <span className="text-sm font-black text-slate-800">₵0.50</span>
                      </div>
                      <div className="flex justify-between items-center px-4 border-t border-slate-100 pt-6">
                         <span className="text-lg font-black text-slate-900">Total Settlement Amount</span>
                         <span className="text-3xl font-black text-indigo-600">₵{(parseFloat(transferAmount) + 0.5).toFixed(2)}</span>
                      </div>
                   </div>
                </div>
              )}

              {step === 'success' && (
                <div className="flex flex-col items-center justify-center h-full text-center py-10 animate-in zoom-in-95">
                   <div className="w-32 h-32 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-emerald-50">
                      <CheckCircle2 size={64} />
                   </div>
                   <h4 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Transaction Settled!</h4>
                   <p className="text-slate-500 font-medium max-w-md mb-10 leading-relaxed">The funds have been pushed through the Mojaloop switch and are now available in the receiver's digital wallet.</p>
                   <button 
                     onClick={() => setStep('identify')}
                     className="px-10 py-4 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl"
                   >
                      Back to Dashboard
                   </button>
                </div>
              )}
            </div>

            {step !== 'success' && (
              <button 
                onClick={handleNext}
                disabled={isProcessing}
                className="w-full mt-12 py-6 bg-indigo-600 text-white rounded-[2.5rem] font-black text-2xl shadow-2xl shadow-indigo-100 hover:scale-[1.02] transition-all flex items-center justify-center gap-4 group"
              >
                {isProcessing ? (
                  <Loader2 className="animate-spin" size={32} />
                ) : (
                  <>
                    {step === 'identify' ? 'Request Quote' : 'Confirm & Commit'}
                    <ChevronRight className="group-hover:translate-x-1 transition-all" size={24} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Network & Insights Column */}
        <div className="space-y-8">
           <div className="bg-slate-900 p-10 rounded-[4rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-8">
                    <ShieldCheck className="text-emerald-500" size={20} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Security & Privacy Rails</span>
                 </div>
                 <h4 className="text-2xl font-black tracking-tight mb-4">Fraud Monitoring AI</h4>
                 <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-xs text-slate-400 font-bold">AML Risk Level</span>
                       <span className="text-xs font-black text-emerald-400 uppercase tracking-widest">LOW (SAFE)</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <span className="text-xs text-slate-400 font-bold">Device Fingerprint</span>
                       <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">VERIFIED</span>
                    </div>
                 </div>
                 <p className="text-[10px] text-slate-500 font-medium leading-relaxed mt-8">
                    EduCat Mojaloop implementation uses zero-knowledge proofs for participant identification and real-time fraud scoring.
                 </p>
              </div>
              <ShieldAlert className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 rotate-12 group-hover:rotate-0 transition-all duration-1000" />
           </div>

           <div className="bg-emerald-600 p-10 rounded-[4rem] text-white shadow-2xl shadow-emerald-100 relative overflow-hidden group">
              <div className="relative z-10 flex flex-col justify-between h-full">
                 <div className="flex justify-between items-start mb-10">
                    <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center">
                       <CreditCard size={32} />
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Total Switch Volume</p>
                       <p className="text-2xl font-black">₵2.8M</p>
                    </div>
                 </div>
                 <div>
                    <h4 className="text-2xl font-black mb-2">Merchant Settlement</h4>
                    <p className="text-sm text-emerald-100 font-medium mb-6">Automatic end-of-day reconciliation with your main BigCapital ledger.</p>
                    <button className="w-full py-4 bg-white text-emerald-700 rounded-3xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
                       Audit Ledger Sync
                    </button>
                 </div>
              </div>
              <Zap className="absolute -right-12 -bottom-12 w-64 h-64 text-white/5 rotate-45 group-hover:rotate-12 transition-all duration-1000" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default MojaloopHub;