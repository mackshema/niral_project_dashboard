import React from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, 
  Database, 
  Globe, 
  Server, 
  Wifi, 
  Activity, 
  ShieldCheck,
  Zap,
  ArrowRight,
  Monitor
} from 'lucide-react';

export default function IoTGateways() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-[#081225] tracking-tight">IoT Connectivity Hub</h2>
        <p className="text-gray-500 text-sm">Visualize edge-to-cloud data flow and node synchronization.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Device Stats */}
        <div className="space-y-6">
          <DeviceStatCard 
            label="Active Gateways" 
            value="14" 
            sub="IND-TN region" 
            icon={<Server className="text-blue-600" />} 
          />
          <DeviceStatCard 
            label="Connected Sensors" 
            value="1,248" 
            sub="Across 245 nodes" 
            icon={<Cpu className="text-purple-600" />} 
          />
          <DeviceStatCard 
            label="MQTT Latency" 
            value="24ms" 
            sub="Server: Asia-South1" 
            icon={<Wifi className="text-green-600" />} 
          />
        </div>

        {/* Visualization Area */}
        <div className="lg:col-span-2 glass rounded-3xl p-12 shadow-soft relative overflow-hidden bg-gradient-to-br from-[#081225] to-[#0a192f] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px] opacity-10" />
          
          <div className="relative z-10 flex flex-col items-center justify-between h-full py-12">
            {/* Cloud Core */}
            <motion.div 
              animate={{ scale: [1, 1.05, 1], rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-40 h-40 rounded-full border-4 border-blue-500/30 flex items-center justify-center relative"
            >
              <div className="absolute inset-0 rounded-full border border-blue-400/50 animate-ping" />
              <div className="w-24 h-24 rounded-full bg-blue-600/20 backdrop-blur-xl flex items-center justify-center">
                 <Globe size={48} className="text-blue-400" />
              </div>
            </motion.div>

            {/* Connection Lines & Flow */}
            <div className="absolute inset-0 flex items-center justify-center">
               <ConnectionLine angle={0} />
               <ConnectionLine angle={60} />
               <ConnectionLine angle={120} />
               <ConnectionLine angle={180} />
               <ConnectionLine angle={240} />
               <ConnectionLine angle={300} />
            </div>

            {/* Edge Nodes Grid */}
            <div className="grid grid-cols-4 gap-12 mt-20">
               <EdgeNode id="ESP-01" status="online" />
               <EdgeNode id="ESP-02" status="online" />
               <EdgeNode id="ESP-03" status="online" />
               <EdgeNode id="ESP-04" status="warning" />
            </div>
          </div>

          <div className="absolute bottom-8 left-8 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Real-time Data Stream: Active</span>
          </div>
        </div>
      </div>

      {/* Packet Logs */}
      <div className="glass rounded-3xl p-8 shadow-soft">
        <div className="flex justify-between items-center mb-8">
           <h3 className="text-lg font-bold text-[#081225]">Real-time Sensor Packets</h3>
           <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Live Updates: 10/s</div>
        </div>
        <div className="space-y-4">
           <PacketLog device="NODE-01" sensor="MQ-Gas" value="12 PPM" time="Now" />
           <PacketLog device="NODE-02" sensor="PIR-Motion" value="Detected" time="1s ago" />
           <PacketLog device="NODE-01" sensor="Water-Lvl" value="85%" time="2s ago" />
           <PacketLog device="NODE-03" sensor="Emergency" value="Safe" time="4s ago" />
        </div>
      </div>
    </div>
  );
}

function ConnectionLine({ angle }: { angle: number }) {
  return (
    <div 
      className="absolute h-[300px] w-px bg-gradient-to-t from-transparent via-blue-500/20 to-transparent"
      style={{ transform: `rotate(${angle}deg)` }}
    />
  );
}

function EdgeNode({ id, status }: any) {
  const color = status === 'online' ? 'bg-blue-500' : 'bg-yellow-500';
  return (
    <motion.div 
      whileHover={{ scale: 1.1 }}
      className="flex flex-col items-center gap-2"
    >
      <div className={`w-10 h-10 rounded-xl ${color}/20 border border-${color.split('-')[1]}-500/50 flex items-center justify-center`}>
         <Monitor size={18} className={`text-${color.split('-')[1]}-400`} />
      </div>
      <span className="text-[8px] font-bold text-gray-500">{id}</span>
    </motion.div>
  );
}

function DeviceStatCard({ label, value, sub, icon }: any) {
  return (
    <div className="glass p-6 rounded-3xl shadow-soft flex items-center gap-6">
      <div className="bg-gray-50 p-4 rounded-2xl">
        {icon}
      </div>
      <div>
        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">{label}</div>
        <div className="text-2xl font-black text-[#081225] leading-tight">{value}</div>
        <div className="text-[10px] text-gray-500 font-medium">{sub}</div>
      </div>
    </div>
  );
}

function PacketLog({ device, sensor, value, time }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl text-xs">
       <div className="flex items-center gap-8 flex-1">
          <div className="w-24 font-bold text-[#0F4C81]">{device}</div>
          <div className="w-24 text-gray-500 uppercase tracking-widest text-[10px] font-bold">{sensor}</div>
          <div className="font-bold text-[#081225]">{value}</div>
       </div>
       <div className="text-gray-400 text-[10px] font-bold uppercase">{time}</div>
    </div>
  );
}
