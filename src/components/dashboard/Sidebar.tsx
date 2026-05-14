import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Cpu, 
  Droplets, 
  Wrench, 
  BarChart3, 
  Map, 
  MessageSquare, 
  Bell, 
  BrainCircuit, 
  Users, 
  Settings,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'monitoring', icon: Activity, label: 'Live Monitoring' },
    { id: 'iot', icon: Cpu, label: 'IoT Sensors' },
    { id: 'water', icon: Droplets, label: 'Water Systems' },
    { id: 'maintenance', icon: Wrench, label: 'Maintenance' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'map', icon: Map, label: 'Smart City Map' },
    { id: 'feedback', icon: MessageSquare, label: 'Feedback' },
    { id: 'alerts', icon: Bell, label: 'Alert Center' },
    { id: 'ai', icon: BrainCircuit, label: 'AI Predictions' },
  ];

  const adminItems = [
    { id: 'users', icon: Users, label: 'User Management' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-72 h-screen fixed left-0 top-0 bg-[#081225] text-white flex flex-col z-50">
      <div className="p-8 flex items-center gap-3">
        <div className="bg-[#0F4C81] p-2 rounded-xl">
          <ShieldCheck size={24} />
        </div>
        <span className="text-xl font-bold tracking-tighter">SmartSan</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mb-4">Core Management</div>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-[#0F4C81] text-white shadow-lg shadow-blue-900/40' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'} />
            <span className="text-sm font-semibold">{item.label}</span>
          </button>
        ))}

        <div className="pt-8 text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mb-4">Administration</div>
        {adminItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-[#0F4C81] text-white' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'} />
            <span className="text-sm font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm">AS</div>
          <div className="flex-1 overflow-hidden">
            <div className="text-xs font-bold truncate">Admin User</div>
            <div className="text-[10px] text-gray-500 truncate">Municipal Head</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
