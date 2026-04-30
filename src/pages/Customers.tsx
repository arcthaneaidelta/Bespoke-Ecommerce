import React, { useState } from 'react';
import { 
  Users, Search, Filter, Plus, Mail, Phone, 
  MapPin, Calendar, CreditCard, ChevronRight, X, 
  MessageSquare, UserCheck, Star, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CUSTOMERS } from '../data/mockData';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Customers: React.FC = () => {
  const [selectedCustomer, setSelectedCustomer] = useState<typeof CUSTOMERS[0] | null>(null);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark">Customer CRM</h1>
          <p className="text-text-muted mt-1">Manage relationships and customer lifecycle.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-white text-dark font-medium hover:bg-background transition-all">
            <Mail className="w-4 h-4" />
            Email All
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Customer
          </button>
        </div>
      </div>

      {/* Customer List */}
      <div className="card-premium overflow-hidden">
        <div className="p-6 border-b border-border flex items-center gap-4 bg-white">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search by name, email, or company..."
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-background transition-all">
            <Filter className="w-4 h-4" />
            Segment
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background/50 border-b border-border">
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Tier</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Total Spend</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Last Order</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {CUSTOMERS.map((customer, i) => (
                <motion.tr 
                  key={customer.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.01 }}
                  onClick={() => setSelectedCustomer(customer)}
                  className="hover:bg-primary/5 transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
                        <img src={customer.avatar} alt={customer.name} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-dark group-hover:text-primary transition-colors">{customer.name}</p>
                        <p className="text-xs text-text-muted">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-fit",
                      customer.tier === 'Gold' ? 'bg-accent/10 text-accent' :
                      customer.tier === 'Silver' ? 'bg-text-muted/10 text-text-muted' :
                      'bg-secondary/10 text-secondary'
                    )}>
                      <Star className="w-3 h-3 fill-current" />
                      {customer.tier}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-dark">${customer.spend.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-text-muted">{customer.lastOrder}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-secondary" />
                      <span className="text-xs font-medium text-dark">Active</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-muted group-hover:text-primary transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Drawer */}
      <AnimatePresence>
        {selectedCustomer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCustomer(null)}
              className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-white shadow-2xl z-[70] flex flex-col"
            >
              <div className="p-8 border-b border-border flex items-center justify-between bg-background/30">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
                    <img src={selectedCustomer.avatar} alt={selectedCustomer.name} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-dark">{selectedCustomer.name}</h2>
                    <p className="text-text-muted flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" /> {selectedCustomer.tier} Member
                    </p>
                  </div>
                </div>
                <button onClick={() => setSelectedCustomer(null)} className="p-2 hover:bg-background rounded-lg transition-colors">
                  <X className="w-6 h-6 text-muted" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-background rounded-xl border border-border">
                    <p className="text-[10px] font-bold text-text-muted uppercase mb-1">Total Spend</p>
                    <p className="text-lg font-bold text-dark">${selectedCustomer.spend.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-background rounded-xl border border-border">
                    <p className="text-[10px] font-bold text-text-muted uppercase mb-1">Orders</p>
                    <p className="text-lg font-bold text-dark">12</p>
                  </div>
                  <div className="p-4 bg-background rounded-xl border border-border">
                    <p className="text-[10px] font-bold text-text-muted uppercase mb-1">Status</p>
                    <p className="text-lg font-bold text-secondary">Active</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 border border-border rounded-lg bg-white">
                      <Mail className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">{selectedCustomer.email}</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-border rounded-lg bg-white">
                      <Phone className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">+1 (555) 000-0000</span>
                    </div>
                  </div>
                </div>

                {/* Hardware Registrations */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider">Hardware Registrations</h3>
                  <div className="space-y-2">
                    {[1, 2].map((_, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border border-border rounded-xl bg-background/20">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-border">
                            <Activity className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-dark">Server Node v4</p>
                            <p className="text-[10px] text-text-muted font-mono">SN-XR4829375</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-secondary bg-secondary/10 px-2 py-1 rounded">Active</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notes Section */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider">Admin Notes</h3>
                  <div className="relative">
                    <textarea 
                      placeholder="Add a private note about this customer..."
                      className="input-premium min-h-[120px] pt-3 resize-none"
                    />
                    <button className="absolute bottom-3 right-3 btn-primary text-xs px-3 py-1.5 flex items-center gap-2">
                      <MessageSquare className="w-3 h-3" /> Save Note
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-border bg-background/30 flex gap-4">
                <button className="flex-1 btn-primary">Process New Order</button>
                <button className="flex-1 px-4 py-2 border border-border rounded-lg font-semibold text-dark hover:bg-white transition-all">Edit Profile</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Customers;
