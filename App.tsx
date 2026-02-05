
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BusFront, 
  CircleDollarSign, 
  LogOut, 
  Bell, 
  Search,
  Menu,
  Store,
  ScanSearch,
  CreditCard,
  RefreshCw,
  Landmark
} from 'lucide-react';
import { AppSection, UserRole } from './types';
import Dashboard from './components/Dashboard';
import StudentManager from './components/StudentManager';
import TransportManager from './components/TransportManager';
import CanteenManager from './components/CanteenManager';
import FinanceManager from './components/FinanceManager';
import BarcodeScanner from './components/BarcodeScanner';
import ExamManager from './components/ExamManager';
import SchoolStore from './components/SchoolStore';
import VisualScanner from './components/VisualScanner';
import PaymentPOS from './components/PaymentPOS';
import MojaloopHub from './components/MojaloopHub';
import AbenaAI from './components/VoiceAssistant';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [userRole, setUserRole] = useState<UserRole>('ADMIN');

  const navigation = [
    { id: AppSection.DASHBOARD, name: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'TEACHER', 'PARENT'] },
    { id: AppSection.STUDENTS, name: 'Academic', icon: Users, roles: ['ADMIN', 'TEACHER'] },
    { id: AppSection.POS_CASHIER, name: 'POS & Invoices', icon: CreditCard, roles: ['ADMIN', 'PARENT'] },
    { id: AppSection.MOJALOOP_HUB, name: 'Mojaloop Hub', icon: RefreshCw, roles: ['ADMIN'] },
    { id: AppSection.VISUAL_AI, name: 'Visual AI Scan', icon: ScanSearch, roles: ['ADMIN', 'TEACHER'] },
    { id: AppSection.FINANCE, name: 'Finance & Ledger', icon: Landmark, roles: ['ADMIN'] },
    { id: AppSection.STORE, name: 'Store & Inventory', icon: Store, roles: ['ADMIN', 'PARENT'] },
    { id: AppSection.TRANSPORT, name: 'Logistics', icon: BusFront, roles: ['ADMIN', 'PARENT'] },
  ];

  const filteredNav = navigation.filter(item => item.roles.includes(userRole));

  const handleAICommand = (cmd: string) => {
    const lowerCmd = cmd.toLowerCase();
    
    // Check for section navigation intents
    if (lowerCmd.includes('dashboard')) setActiveSection(AppSection.DASHBOARD);
    else if (lowerCmd.includes('pos') || lowerCmd.includes('cashier') || lowerCmd.includes('invoice') || lowerCmd.includes('bill')) setActiveSection(AppSection.POS_CASHIER);
    else if (lowerCmd.includes('accounting') || lowerCmd.includes('finance') || lowerCmd.includes('ledger')) setActiveSection(AppSection.FINANCE);
    else if (lowerCmd.includes('store') || lowerCmd.includes('inventory')) setActiveSection(AppSection.STORE);
    else if (lowerCmd.includes('visual') || lowerCmd.includes('scan')) setActiveSection(AppSection.VISUAL_AI);
    else if (lowerCmd.includes('mojaloop') || lowerCmd.includes('send money')) setActiveSection(AppSection.MOJALOOP_HUB);
    else if (lowerCmd.includes('student') || lowerCmd.includes('enroll')) setActiveSection(AppSection.STUDENTS);

    // Global action dispatch
    window.dispatchEvent(new CustomEvent('abena:action', { detail: cmd }));
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-slate-200 transition-all duration-300 flex flex-col z-50`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-indigo-100">
            <span className="text-white font-black text-xl">E</span>
          </div>
          {isSidebarOpen && <h1 className="font-black text-xl text-slate-800 tracking-tighter">EduCat Pro</h1>}
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto scrollbar-hide">
          {filteredNav.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                activeSection === item.id 
                  ? 'bg-indigo-600 text-white font-bold shadow-xl shadow-indigo-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <item.icon size={22} className="shrink-0" />
              {isSidebarOpen && <span className="text-sm">{item.name}</span>}
            </button>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-slate-100 space-y-2 bg-slate-50/50">
          <div className={`flex flex-col gap-1 ${!isSidebarOpen && 'items-center'}`}>
            {(['ADMIN', 'TEACHER', 'PARENT'] as UserRole[]).map(role => (
              <button 
                key={role}
                onClick={() => setUserRole(role)}
                className={`text-left px-3 py-2 rounded-xl text-[10px] font-black tracking-widest transition-all ${
                  userRole === role ? 'bg-white text-indigo-700 shadow-md border border-indigo-100' : 'text-slate-500 hover:bg-white hover:shadow-sm'
                }`}
              >
                {isSidebarOpen ? role : role[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-500 hover:text-red-600 transition-colors">
            <LogOut size={22} />
            {isSidebarOpen && <span className="text-sm font-bold">Sign Out</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-40">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2.5 hover:bg-slate-100 rounded-xl transition-all lg:hidden"
            >
              <Menu size={24} />
            </button>
            <div className="relative group max-w-md hidden sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Abena AI listening... 'Record ₵50 for Sarah'" 
                className="pl-12 pr-6 py-3 bg-slate-100 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-indigo-500 transition-all w-80 lg:w-[400px]"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden lg:flex items-center gap-3 bg-indigo-50 px-4 py-2 rounded-2xl text-indigo-700 text-xs font-black border border-indigo-100">
                <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-pulse"></div>
                BILINGUAL AI ACTIVE
             </div>
            
            <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl relative transition-all">
              <Bell size={22} />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden xl:block">
                <p className="text-sm font-black text-slate-800 leading-tight">Sarah Jenkins</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{userRole}</p>
              </div>
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userRole}&backgroundColor=b6e3f4`} 
                alt="Profile" 
                className="w-11 h-11 rounded-2xl border-2 border-slate-100 shadow-sm"
              />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/30">
          {activeSection === AppSection.DASHBOARD && <Dashboard />}
          {activeSection === AppSection.STUDENTS && <StudentManager />}
          {activeSection === AppSection.TRANSPORT && <TransportManager />}
          {activeSection === AppSection.CANTEEN && <CanteenManager />}
          {activeSection === AppSection.FINANCE && <FinanceManager />}
          {activeSection === AppSection.SCANNER && <BarcodeScanner />}
          {activeSection === AppSection.EXAMS && <ExamManager />}
          {activeSection === AppSection.STORE && <SchoolStore />}
          {activeSection === AppSection.VISUAL_AI && <VisualScanner />}
          {activeSection === AppSection.POS_CASHIER && <PaymentPOS />}
          {activeSection === AppSection.MOJALOOP_HUB && <MojaloopHub />}
        </div>
      </main>

      <AbenaAI 
        onCommand={handleAICommand} 
        currentSection={activeSection} 
        userRole={userRole} 
      />
    </div>
  );
};

export default App;
