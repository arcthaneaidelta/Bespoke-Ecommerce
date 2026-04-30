import React, { useState } from 'react';
import { 
  Cpu, Search, Filter, Plus, RefreshCw, 
  MoreHorizontal, Activity, Shield, HardDrive, Info, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HARDWARE } from '../data/mockData';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Hardware: React.FC = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [progress, setProgress] = useState(0);

  const startUpdate = () => {
    setIsUpdating(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsUpdating(false), 1000);
          return 100;
        }
        return prev + 1;
      });
    }, 50);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark">Hardware Registry</h1>
          <p className="text-text-muted mt-1">Monitor and manage all deployed physical units.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={startUpdate}
            className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-white text-dark font-medium hover:bg-background transition-all"
          >
            <RefreshCw className={cn("w-4 h-4", isUpdating && "animate-spin")} />
            Bulk Firmware Update
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Register Device
          </button>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-premium p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-text-muted uppercase">Active Devices</p>
            <p className="text-2xl font-black text-dark">32 / 34</p>
          </div>
        </div>
        <div className="card-premium p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-text-muted uppercase">Under Warranty</p>
            <p className="text-2xl font-black text-dark">28 Units</p>
          </div>
        </div>
        <div className="card-premium p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-text-muted uppercase">Storage Used</p>
            <p className="text-2xl font-black text-dark">1.4 PB</p>
          </div>
        </div>
      </div>

      {/* Hardware Table */}
      <div className="card-premium overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between bg-white">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search serial numbers..."
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
          <button className="flex items-center gap-2 text-sm font-semibold text-text-muted hover:text-dark">
            <Filter className="w-4 h-4" />
            Filter Status
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background/50 border-b border-border">
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Serial Number</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Warranty</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Firmware</th>
                <th className="px-6 py-4 w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {HARDWARE.map((unit, i) => (
                <motion.tr 
                  key={unit.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="hover:bg-background/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono font-bold text-primary">{unit.serial}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-dark">{unit.product?.name || "Server Node v4"}</p>
                    <p className="text-xs text-text-muted">Registered: {unit.regDate}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-dark font-medium">{unit.customer.name}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
                      unit.warrantyStatus === 'Active' ? 'bg-secondary/10 text-secondary' :
                      unit.warrantyStatus === 'Expiring Soon' ? 'bg-accent/10 text-accent pulse' :
                      'bg-red-500/10 text-red-500'
                    )}>
                      {unit.warrantyStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-secondary" />
                      <span className="text-xs font-bold text-dark">{unit.firmware}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-muted hover:text-dark">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Firmware Update Modal */}
      <AnimatePresence>
        {isUpdating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl p-8"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  <RefreshCw className="w-10 h-10 animate-spin" />
                </div>
                <h2 className="text-2xl font-bold text-dark mb-2">Updating Firmware</h2>
                <p className="text-text-muted mb-8">Deploying version 2.9.4 across 34 active units. Please do not disconnect.</p>
                
                <div className="w-full space-y-2 mb-8">
                  <div className="flex justify-between text-sm font-bold text-dark">
                    <span>Overall Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-border rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="p-4 bg-background rounded-xl border border-border">
                    <p className="text-xs font-bold text-text-muted uppercase mb-1">Status</p>
                    <p className="text-sm font-bold text-dark">Propagating...</p>
                  </div>
                  <div className="p-4 bg-background rounded-xl border border-border">
                    <p className="text-xs font-bold text-text-muted uppercase mb-1">Time Left</p>
                    <p className="text-sm font-bold text-dark">~ 45 seconds</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Hardware;
