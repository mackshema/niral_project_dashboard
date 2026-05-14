import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import Overview from './Overview';
import LiveMonitoring from './LiveMonitoring';
import IoTGateways from './IoTGateways';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminDashboardProps {
  onNavigate: (page: any) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'monitoring':
        return <LiveMonitoring />;
      case 'iot':
        return <IoTGateways />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-120px)] opacity-30">
            <h2 className="text-2xl font-bold tracking-tight text-[#081225] capitalize">{activeTab.replace('-', ' ')}</h2>
            <p className="text-sm">Enterprise module coming soon...</p>
          </div>
        );
    }
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <TopNavbar />
      
      <main className="pl-72 pt-20">
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
