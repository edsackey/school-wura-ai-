
import React from 'react';
import { 
  Users, 
  Bus, 
  TrendingUp, 
  CreditCard,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', attendance: 92, revenue: 4500 },
  { name: 'Tue', attendance: 88, revenue: 5200 },
  { name: 'Wed', attendance: 94, revenue: 4800 },
  { name: 'Thu', attendance: 91, revenue: 6100 },
  { name: 'Fri', attendance: 85, revenue: 5900 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">System Overview</h2>
        <div className="text-sm text-slate-500">Academic Year 2024-25</div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Students</p>
            <p className="text-xl font-bold">1,248</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
            <Bus size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Fleet Status</p>
            <p className="text-xl font-bold">24 Active</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <CreditCard size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Revenue (MTD)</p>
            <p className="text-xl font-bold">$12,450</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Avg Attendance</p>
            <p className="text-xl font-bold">91.4%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Attendance Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Area type="monotone" dataKey="attendance" stroke="#6366f1" fillOpacity={1} fill="url(#colorAttendance)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Notifications & Tasks */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold mb-4">Critical Alerts</h3>
          <div className="space-y-4 flex-1">
            <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="text-red-500" size={16} />
                <span className="font-semibold text-xs text-red-700">Fleet Maintenance</span>
              </div>
              <p className="text-sm text-slate-600">Bus #12 requires immediate brake service.</p>
            </div>
            <div className="p-3 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="text-amber-500" size={16} />
                <span className="font-semibold text-xs text-amber-700">Fee Delinquency</span>
              </div>
              <p className="text-sm text-slate-600">42 students have overdue tuition payments.</p>
            </div>
          </div>
          <button className="mt-6 flex items-center justify-center gap-2 text-indigo-600 font-semibold text-sm hover:gap-3 transition-all">
            View All Reports <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
