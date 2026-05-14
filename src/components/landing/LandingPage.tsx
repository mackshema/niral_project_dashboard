import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  ArrowRight, 
  Zap, 
  Cpu, 
  Globe, 
  BarChart3, 
  Map as MapIcon,
  Activity,
  Droplets,
  Bell,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: any) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-100 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-[#0F4C81] p-2 rounded-lg">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tighter text-[#081225]">SmartSan</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#features" className="hover:text-[#0F4C81] transition-colors">Features</a>
          <a href="#solutions" className="hover:text-[#0F4C81] transition-colors">Solutions</a>
          <a href="#iot" className="hover:text-[#0F4C81] transition-colors">IoT Stack</a>
          <a href="#pricing" className="hover:text-[#0F4C81] transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate('login')}
            className="text-sm font-semibold text-[#081225] hover:text-[#0F4C81]"
          >
            Admin Portal
          </button>
          <button 
            onClick={() => onNavigate('user')}
            className="btn-primary py-2 px-5 text-sm"
          >
            Explore Nearby
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-50 -z-10" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-blue-100 rounded-full blur-3xl opacity-30 -z-10" />

        <div className="max-w-7xl mx-auto grid md:grid-template-columns-[1.2fr_1fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0F4C81] text-xs font-bold mb-6">
              <Zap size={14} fill="currentColor" /> AI + IOT POWERED SMART SANITATION
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#081225] leading-[1.1] tracking-tight mb-8">
              Monitor Public Toilets <span className="text-[#0F4C81]">Intelligently.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 mb-10 leading-relaxed max-w-xl">
              World-class IoT platform designed for smart cities to monitor, manage, and optimize public sanitation systems in real-time.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onNavigate('user')}
                className="btn-primary flex items-center gap-2 group"
              >
                Find Nearest Unit <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onNavigate('login')}
                className="btn-secondary flex items-center gap-2"
              >
                Admin Access
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="glass p-4 rounded-3xl shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bbbda5366a21?auto=format&fit=crop&q=80&w=1000" 
                alt="Dashboard Preview" 
                className="rounded-2xl w-full object-cover"
              />
              {/* Floating Stat Cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-white"
              >
                <div className="bg-green-50 p-2 rounded-lg">
                  <CheckCircle2 className="text-green-600" size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Health Score</div>
                  <div className="text-lg font-extrabold text-[#081225]">98%</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-white"
              >
                <div className="bg-blue-50 p-2 rounded-lg">
                  <Droplets className="text-blue-600" size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Water Level</div>
                  <div className="text-lg font-extrabold text-[#081225]">85%</div>
                </div>
              </motion.div>
            </div>
            
            {/* Decorative Dots */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 border-y border-gray-100 px-6 md:px-12 bg-gray-50/30">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
          <div className="text-2xl font-black tracking-tighter text-[#081225]">METRO</div>
          <div className="text-2xl font-black tracking-tighter text-[#081225]">SMART CITY</div>
          <div className="text-2xl font-black tracking-tighter text-[#081225]">AIRPORT</div>
          <div className="text-2xl font-black tracking-tighter text-[#081225]">MUNICIPALITY</div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-[#081225] mb-4">Enterprise Grade Monitoring</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">Built for scale, security, and real-time efficiency across your entire sanitation infrastructure.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Cpu className="text-[#0F4C81]" size={32} />}
            title="IoT Gateway v2"
            desc="Seamlessly connect thousands of sensors via ESP32 nodes and MQTT."
          />
          <FeatureCard 
            icon={<BarChart3 className="text-[#0F4C81]" size={32} />}
            title="AI Predictions"
            desc="Predict cleaning cycles and water usage before issues arise."
          />
          <FeatureCard 
            icon={<MapIcon className="text-[#0F4C81]" size={32} />}
            title="Smart City Map"
            desc="Live tracking and locator for all units with hygiene heatmaps."
          />
          <FeatureCard 
            icon={<Droplets className="text-[#0F4C81]" size={32} />}
            title="Water Management"
            desc="Automated water level monitoring and pump control integration."
          />
          <FeatureCard 
            icon={<Bell className="text-[#0F4C81]" size={32} />}
            title="Real-time Alerts"
            desc="Instant notifications for overflow, bad odor, or sensor failures."
          />
          <FeatureCard 
            icon={<Lock className="text-[#0F4C81]" size={32} />}
            title="Enterprise Security"
            desc="Role-based access and military-grade encryption for city data."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081225] text-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-white/10 p-2 rounded-lg">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tighter">SmartSan</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8">
              Leading the revolution in smart city sanitation management through integrated IoT and AI solutions.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <div className="flex flex-col gap-4 text-gray-400 text-sm">
              <a href="#" className="hover:text-white">Dashboard</a>
              <a href="#" className="hover:text-white">IoT Gateway</a>
              <a href="#" className="hover:text-white">API Docs</a>
              <a href="#" className="hover:text-white">Security</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <div className="flex flex-col gap-4 text-gray-400 text-sm">
              <a href="#" className="hover:text-white">About Us</a>
              <a href="#" className="hover:text-white">Contact</a>
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          © 2026 SmartSan Technologies. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-8 rounded-3xl border border-gray-100 bg-white shadow-soft hover:shadow-xl transition-all"
    >
      <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h4 className="text-xl font-bold text-[#081225] mb-3">{title}</h4>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}
