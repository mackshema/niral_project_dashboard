import React from 'react';
import { Search, Bell, Cloud, ChevronDown, Moon, Sun, Activity } from 'lucide-react';

export default function TopNavbar() {
  return (
    <header className="h-20 bg-white border-b border-gray-100 px-8 flex justify-between items-center fixed top-0 right-0 left-72 z-40">
      <div className="flex-1 flex items-center gap-6">
        <div className="relative w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0F4C81] transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search nodes, alerts, or analytics..." 
            className="w-full bg-gray-50 border-none rounded-xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-bold text-green-700 uppercase tracking-wider">Cloud Connected</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 border-r border-gray-100 pr-4 mr-4">
          <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-[#0F4C81] transition-all">
            <Sun size={20} />
          </button>
          <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-[#0F4C81] transition-all">
            <Bell size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden md:block">
            <div className="text-sm font-bold text-[#081225]">System Admin</div>
            <div className="text-[10px] text-gray-400 font-medium">Headquarters Tamil Nadu</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
          </div>
          <ChevronDown size={16} className="text-gray-400 group-hover:text-[#0F4C81] transition-all" />
        </div>
      </div>
    </header>
  );
}
