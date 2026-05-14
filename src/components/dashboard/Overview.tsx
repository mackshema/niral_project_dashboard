import React from 'react';
import { 
  Users, 
  Droplets, 
  Activity, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Filter
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const data = [
  { name: 'Mon', usage: 4000, water: 2400 },
  { name: 'Tue', usage: 3000, water: 1398 },
  { name: 'Wed', usage: 2000, water: 9800 },
  { name: 'Thu', usage: 2780, water: 3908 },
  { name: 'Fri', usage: 1890, water: 4800 },
  { name: 'Sat', usage: 2390, water: 3800 },
  { name: 'Sun', usage: 3490, water: 4300 },
];

export default function Overview() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-[#081225] tracking-tight">Executive Overview</h2>
          <p className="text-gray-500 text-sm">Real-time performance metrics across your smart sanitation grid.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary py-2 px-4 text-xs flex items-center gap-2">
            <Calendar size={14} /> Last 7 Days
          </button>
          <button className="btn-secondary py-2 px-4 text-xs flex items-center gap-2">
            <Filter size={14} /> Filter Regions
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          label="Total Daily Users" 
          value="12,450" 
          trend="+14.2%" 
          trendUp={true} 
          icon={<Users className="text-blue-600" size={20} />} 
        />
        <KpiCard 
          label="Avg. Hygiene Score" 
          value="92%" 
          trend="+2.1%" 
          trendUp={true} 
          icon={<Activity className="text-green-600" size={20} />} 
        />
        <KpiCard 
          label="Water Consumption" 
          value="24.5k L" 
          trend="-4.5%" 
          trendUp={false} 
          icon={<Droplets className="text-cyan-600" size={20} />} 
        />
        <KpiCard 
          label="Active Alerts" 
          value="03" 
          trend="Critical" 
          trendUp={false} 
          icon={<AlertTriangle className="text-red-600" size={20} />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass rounded-3xl p-8 shadow-soft">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-[#081225]">System Usage Trends</h3>
            <div className="flex gap-4">
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#0F4C81]" />
                  <span className="text-xs text-gray-500">Users</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-200" />
                  <span className="text-xs text-gray-500">Water Consumption</span>
               </div>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F4C81" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0F4C81" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="usage" stroke="#0F4C81" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
                <Area type="monotone" dataKey="water" stroke="#CBD5E1" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-3xl p-8 shadow-soft">
          <h3 className="text-lg font-bold text-[#081225] mb-8">Maintenance Overdue</h3>
          <div className="space-y-6">
            <MaintenanceItem unit="Unit-042" location="Bus Terminal" time="12h Overdue" status="Critical" />
            <MaintenanceItem unit="Unit-128" location="City Park" time="4h Overdue" status="High" />
            <MaintenanceItem unit="Unit-009" location="Railway Platform 1" time="2h Overdue" status="Medium" />
            <MaintenanceItem unit="Unit-056" location="Shopping Mall" time="1h Overdue" status="Low" />
          </div>
          <button className="w-full mt-12 py-3 text-sm font-bold text-[#0F4C81] bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
            View Maintenance Schedule
          </button>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, trend, trendUp, icon }: any) {
  return (
    <div className="glass p-6 rounded-3xl shadow-soft group hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start mb-6">
        <div className="bg-gray-50 p-3 rounded-2xl group-hover:bg-blue-50 transition-colors">
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {trend}
        </div>
      </div>
      <div>
        <div className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">{label}</div>
        <div className="text-3xl font-black text-[#081225]">{value}</div>
      </div>
    </div>
  );
}

function MaintenanceItem({ unit, location, time, status }: any) {
  const statusColor = status === 'Critical' ? 'bg-red-500' : status === 'High' ? 'bg-orange-500' : 'bg-blue-500';
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${statusColor}`} />
        <div>
          <div className="text-xs font-bold text-[#081225]">{unit}</div>
          <div className="text-[10px] text-gray-400">{location}</div>
        </div>
      </div>
      <div className="text-[10px] font-bold text-gray-500">{time}</div>
    </div>
  );
}
