
import React from 'react';
import { Bus, MapPin, Navigation, Clock, ShieldCheck, Activity } from 'lucide-react';

const TransportManager: React.FC = () => {
  const routes = [
    { id: '1', bus: 'B-01', route: 'Downtown - North Wing', status: 'En Route', students: 42, driver: 'Robert M.' },
    { id: '2', bus: 'B-04', route: 'West Ridge - Suburbia', status: 'Idle', students: 38, driver: 'Anna S.' },
    { id: '3', bus: 'B-12', route: 'Riverdale Circuit', status: 'Maintenance', students: 0, driver: 'Mark D.' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Fleet & Logistics</h2>
          <p className="text-slate-500">Real-time route tracking and maintenance logs.</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2">
          <Navigation size={18} /> Add Route
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Placeholder */}
        <div className="lg:col-span-2 h-[500px] bg-slate-200 rounded-3xl relative overflow-hidden flex items-center justify-center border-4 border-white shadow-xl group">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/800/600')] bg-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700"></div>
          <div className="relative z-10 p-8 bg-white/80 backdrop-blur-md rounded-2xl text-center border border-white shadow-2xl">
            <Activity className="mx-auto mb-4 text-indigo-600 animate-pulse" size={48} />
            <h3 className="text-lg font-bold text-slate-800">Live GPS Dashboard</h3>
            <p className="text-sm text-slate-600 max-w-xs">Connecting to EduCat Geo-Services... Interactive map integration for real-time fleet movement.</p>
          </div>
          
          {/* Mock Markers */}
          <div className="absolute top-1/4 left-1/3 p-2 bg-indigo-600 text-white rounded-full shadow-lg animate-bounce">
            <Bus size={20} />
          </div>
          <div className="absolute bottom-1/3 right-1/4 p-2 bg-green-600 text-white rounded-full shadow-lg">
            <Bus size={20} />
          </div>
        </div>

        {/* Route List */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg text-slate-800">Active Routes</h3>
          {routes.map((route) => (
            <div key={route.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    route.status === 'En Route' ? 'bg-green-50 text-green-600' : 
                    route.status === 'Idle' ? 'bg-slate-50 text-slate-400' : 'bg-red-50 text-red-600'
                  }`}>
                    <Bus size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{route.bus}</h4>
                    <p className="text-xs text-slate-500">{route.driver}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                  route.status === 'En Route' ? 'bg-green-100 text-green-700' : 
                  route.status === 'Idle' ? 'bg-slate-100 text-slate-600' : 'bg-red-100 text-red-700'
                }`}>
                  {route.status}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin size={16} className="text-slate-400" />
                  <span className="truncate">{route.route}</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium uppercase tracking-tighter">
                  <div className="flex items-center gap-1"><Clock size={14} /> 12:45 PM ETA</div>
                  <div className="flex items-center gap-1 text-indigo-600"><ShieldCheck size={14} /> GPS Secure</div>
                </div>
              </div>
            </div>
          ))}
          
          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 text-indigo-800 text-center">
            <p className="text-xs font-bold uppercase tracking-widest mb-2">Maintenance Alert</p>
            <p className="text-sm">2 vehicles are scheduled for routine inspection this weekend.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportManager;
