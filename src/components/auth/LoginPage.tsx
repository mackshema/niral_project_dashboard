import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, User, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onNavigate: (page: any) => void;
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2 -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-3xl opacity-40 -translate-x-1/2 translate-y-1/2 -z-10" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="bg-[#0F4C81] p-2 rounded-xl">
              <ShieldCheck className="text-white" size={28} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-[#081225]">SmartSan</span>
          </div>
          <h1 className="text-3xl font-black text-[#081225] tracking-tight mb-2">Admin Access</h1>
          <p className="text-gray-500 text-sm">Authorized personnel only.</p>
        </div>

        <div className="glass rounded-[32px] p-10 shadow-2xl shadow-blue-900/5 border border-white">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Account Identifier</label>
               <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#0F4C81] transition-colors" size={18} />
                  <input 
                    type="text" 
                    placeholder="admin_tn_central"
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:bg-white focus:border-blue-100 transition-all outline-none"
                  />
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Secure Key</label>
               <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#0F4C81] transition-colors" size={18} />
                  <input 
                    type="password" 
                    placeholder="••••••••••••"
                    className="w-full bg-gray-50 border-2 border-transparent rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:bg-white focus:border-blue-100 transition-all outline-none"
                  />
               </div>
            </div>

            <div className="flex justify-end">
               <a href="#" className="text-xs font-bold text-[#0F4C81] hover:underline">Forgot access key?</a>
            </div>

            <button 
              onClick={() => onNavigate('admin')}
              className="w-full btn-primary py-4 rounded-2xl flex items-center justify-center gap-2 group shadow-xl"
            >
              Sign In to Console <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-gray-50 text-center">
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Enterprise Security Enabled</p>
             <p className="text-[10px] text-gray-400">Multi-factor authentication required for admin nodes.</p>
          </div>
        </div>

        <p className="text-center mt-10 text-xs text-gray-400">
          Don't have an account? <a href="#" className="text-[#0F4C81] font-bold">Contact Municipal Dept.</a>
        </p>
      </motion.div>
    </div>
  );
}
