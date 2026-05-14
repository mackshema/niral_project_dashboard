import React from 'react';
import { useIoTSystem } from '../../hooks/useIoTSystem';
import type { ToiletNode } from '../../hooks/useIoTSystem';
import { motion } from 'framer-motion';
import { 
  Droplets, 
  Wind, 
  Activity, 
  MapPin, 
  Wifi, 
  Battery, 
  Clock,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

export default function LiveMonitoring() {
  const { nodes } = useIoTSystem();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-[#081225] tracking-tight">Live Node Network</h2>
          <p className="text-gray-500 text-sm">Real-time telemetry from all connected smart sanitation nodes.</p>
        </div>
        <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
           <button className="bg-white text-[#081225] shadow-sm px-4 py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase">Grid View</button>
           <button className="text-gray-500 px-4 py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase">List View</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nodes.map((node) => (
          <ToiletCard key={node.id} node={node} />
        ))}
      </div>
    </div>
  );
}

function ToiletCard({ node }: { node: ToiletNode }) {
  const statusColors = {
    clean: 'bg-green-500',
    busy: 'bg-yellow-500',
    maintenance: 'bg-red-500',
    offline: 'bg-gray-500'
  };

  const statusTextColors = {
    clean: 'text-green-600 bg-green-50',
    busy: 'text-yellow-600 bg-yellow-50',
    maintenance: 'text-red-600 bg-red-50',
    offline: 'text-gray-600 bg-gray-50'
  };

  return (
    <motion.div 
      layout
      className="glass rounded-3xl overflow-hidden shadow-soft hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
             <div className={`w-3 h-3 rounded-full ${statusColors[node.status]} animate-pulse`} />
             <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusTextColors[node.status]}`}>
               {node.status}
             </div>
          </div>
          <div className="flex gap-2">
            <Wifi size={14} className={node.online ? "text-green-500" : "text-gray-300"} />
            <Battery size={14} className="text-green-500" />
          </div>
        </div>
        
        <h3 className="text-lg font-black text-[#081225] leading-tight mb-1">{node.id}</h3>
        <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
          <MapPin size={12} /> {node.location}
        </div>
      </div>

      {/* Sensor Grid */}
      <div className="grid grid-cols-2 gap-px bg-gray-100 flex-1 border-y border-gray-100">
        <SensorItem 
          icon={<Droplets size={16} className="text-blue-500" />} 
          label="Water Level" 
          value={`${Math.round(node.sensors.waterLevel)}%`} 
          bg="bg-white"
        />
        <SensorItem 
          icon={<Wind size={16} className="text-green-500" />} 
          label="Odor Index" 
          value={`${Math.round(node.sensors.mqGas)} PPM`} 
          bg="bg-white"
        />
        <SensorItem 
          icon={<Activity size={16} className="text-royal" />} 
          label="Usage Score" 
          value={`${node.cleanlinessScore}%`} 
          bg="bg-white"
        />
        <SensorItem 
          icon={<Clock size={16} className="text-gray-500" />} 
          label="Last Clean" 
          value="12m ago" 
          bg="bg-white"
        />
      </div>

      {/* Footer */}
      <div className="p-4 flex items-center justify-between">
        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          {node.usageCount} Total Users
        </div>
        <button className="text-[#0F4C81] text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all">
          View Detailed Analytics <ChevronRight size={14} />
        </button>
      </div>

      {/* Progress Bar (Water) */}
      <div className="h-1 bg-gray-100 w-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${node.sensors.waterLevel}%` }}
          className={`h-full ${node.sensors.waterLevel < 20 ? 'bg-red-500' : 'bg-[#0F4C81]'}`}
        />
      </div>
    </motion.div>
  );
}

function SensorItem({ icon, label, value, bg }: any) {
  return (
    <div className={`p-4 ${bg} flex flex-col gap-2`}>
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">{label}</span>
      </div>
      <div className="text-lg font-black text-[#081225] leading-none">{value}</div>
    </div>
  );
}
