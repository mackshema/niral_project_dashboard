import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Navigation, 
  Star, 
  Accessibility, 
  ShieldCheck, 
  Droplets, 
  Clock, 
  Search, 
  Filter, 
  QrCode,
  MessageSquare,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { useIoTSystem } from '../../hooks/useIoTSystem';
import type { ToiletNode } from '../../hooks/useIoTSystem';

interface UserDashboardProps {
  onNavigate: (page: any) => void;
}

export default function UserDashboard({ onNavigate }: UserDashboardProps) {
  const { nodes } = useIoTSystem();
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 glass border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <button 
          onClick={() => onNavigate('landing')}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ArrowLeft size={20} className="text-[#081225]" />
        </button>
        <div className="text-lg font-black tracking-tight text-[#081225]">Find a SmartSan</div>
        <div className="w-10 h-10 rounded-xl bg-[#0F4C81] flex items-center justify-center shadow-lg shadow-blue-900/20 text-white font-bold text-xs">
          JD
        </div>
      </header>

      <main className="p-6 max-w-2xl mx-auto space-y-8">
        {/* Search */}
        <div className="relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0F4C81] transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search by area, mall, or station..." 
            className="w-full bg-white border-none shadow-soft rounded-[24px] py-4 pl-14 pr-12 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors">
            <Filter size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Quick Filters */}
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {['All', 'Accessible', 'Women Safety', 'Baby Care', 'Premium'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat 
                  ? 'bg-[#0F4C81] text-white shadow-lg shadow-blue-900/20' 
                  : 'bg-white text-gray-400 border border-gray-100 hover:border-blue-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Nearby Units */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-extrabold text-[#081225]">Nearby Facilities</h3>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">3 Units Found</span>
          </div>

          {nodes.map((node) => (
            <UserToiletCard key={node.id} node={node} />
          ))}
        </div>
      </main>

      {/* Floating Action Button */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-[24px] bg-[#0F4C81] text-white shadow-2xl shadow-blue-900/40 flex items-center justify-center z-50"
      >
        <QrCode size={28} />
      </motion.button>
    </div>
  );
}

function UserToiletCard({ node }: { node: ToiletNode }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="glass p-6 rounded-[32px] shadow-soft border border-white hover:shadow-xl transition-all group"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <h4 className="text-xl font-black text-[#081225] leading-tight mb-1 group-hover:text-[#0F4C81] transition-colors">{node.location}</h4>
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <MapPin size={12} className="text-gray-300" /> 0.8 km • {node.name}
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1.5 rounded-full border border-yellow-100">
          <Star size={12} fill="#EAB308" className="text-yellow-500" />
          <span className="text-xs font-black text-yellow-700">4.8</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-50 rounded-2xl p-3 flex flex-col items-center gap-1">
          <Clock size={16} className="text-blue-500" />
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Wait</div>
          <div className="text-xs font-black text-[#081225]">2 min</div>
        </div>
        <div className="bg-gray-50 rounded-2xl p-3 flex flex-col items-center gap-1">
          <ShieldCheck size={16} className="text-green-500" />
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Safety</div>
          <div className="text-xs font-black text-[#081225]">High</div>
        </div>
        <div className="bg-gray-50 rounded-2xl p-3 flex flex-col items-center gap-1">
          <Droplets size={16} className="text-cyan-500" />
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hygiene</div>
          <div className="text-xs font-black text-[#081225]">{node.cleanlinessScore}%</div>
        </div>
      </div>

      <div className="flex gap-4">
        <button className="flex-1 btn-primary py-3 rounded-2xl text-xs flex items-center justify-center gap-2">
          <Navigation size={16} /> Navigate
        </button>
        <button className="flex-1 btn-secondary py-3 rounded-2xl text-xs flex items-center justify-center gap-2">
          <MessageSquare size={16} /> Feedback
        </button>
      </div>
    </motion.div>
  );
}
