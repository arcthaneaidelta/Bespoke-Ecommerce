import React, { useState } from 'react';
import { 
  Search, Filter, Download, MoreHorizontal, 
  ChevronDown, ChevronUp, ExternalLink, Mail, 
  Printer, CheckSquare, Square, FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ORDERS } from '../data/mockData';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const statusFilters = ["All", "Pending", "Processing", "Shipped", "Delivered", "Refunded"];

const Orders: React.FC = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);

  const filteredOrders = ORDERS.filter(o => activeTab === "All" || o.status === activeTab);

  const toggleSelectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map(o => o.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedOrders.includes(id)) {
      setSelectedOrders(prev => prev.filter(item => item !== id));
    } else {
      setSelectedOrders(prev => [...prev, id]);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark">Order Management</h1>
          <p className="text-text-muted mt-1">Track and manage customer orders and shipments.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-white text-dark font-medium hover:bg-background transition-all">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Printer className="w-4 h-4" />
            Print Labels
          </button>
        </div>
      </div>

      {/* Pipeline Tabs */}
      <div className="flex items-center gap-2 border-b border-border">
        {statusFilters.map(status => (
          <button
            key={status}
            onClick={() => setActiveTab(status)}
            className={cn(
              "px-6 py-4 text-sm font-semibold transition-all relative",
              activeTab === status ? "text-primary" : "text-text-muted hover:text-dark"
            )}
          >
            {status}
            {activeTab === status && (
              <motion.div layoutId="order-tabs" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Table Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search orders..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <AnimatePresence>
          {selectedOrders.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex items-center gap-3 bg-primary/5 px-4 py-2 rounded-lg border border-primary/20"
            >
              <span className="text-sm font-bold text-primary">{selectedOrders.length} orders selected</span>
              <div className="w-px h-4 bg-primary/20 mx-1" />
              <button className="text-xs font-bold text-primary hover:underline">Update Status</button>
              <button className="text-xs font-bold text-primary hover:underline">Bulk Print</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Orders Table */}
      <div className="card-premium overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background/50 border-b border-border">
                <th className="px-6 py-4 w-12">
                  <button onClick={toggleSelectAll} className="text-primary">
                    {selectedOrders.length === filteredOrders.length ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                  </button>
                </th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider text-center">Items</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider text-right">Total</th>
                <th className="px-6 py-4 w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((order, i) => (
                <React.Fragment key={order.id}>
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className={cn(
                      "hover:bg-background/50 transition-colors cursor-pointer",
                      expandedRow === order.id ? "bg-background/30" : ""
                    )}
                    onClick={() => setExpandedRow(expandedRow === order.id ? null : order.id)}
                  >
                    <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => toggleSelect(order.id)} className="text-primary">
                        {selectedOrders.includes(order.id) ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-primary">#{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-xs font-bold">
                          {order.customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-semibold text-dark">{order.customer.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-muted">{order.date}</span>
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-dark">{order.items}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        order.status === 'Delivered' ? 'bg-secondary/10 text-secondary' :
                        order.status === 'Pending' ? 'bg-accent/10 text-accent' :
                        order.status === 'Refunded' ? 'bg-red-500/10 text-red-500' :
                        'bg-primary/10 text-primary'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-bold text-dark">${order.total.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {expandedRow === order.id ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
                    </td>
                  </motion.tr>
                  {/* Expanded Detail View */}
                  <AnimatePresence>
                    {expandedRow === order.id && (
                      <tr>
                        <td colSpan={8} className="px-6 py-0 border-none">
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="py-6 px-12 grid grid-cols-1 md:grid-cols-3 gap-8 bg-background/20 rounded-xl my-4 border border-border/50">
                              <div className="space-y-4">
                                <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider">Ship to</h4>
                                <div className="text-sm">
                                  <p className="font-semibold text-dark">{order.customer.name}</p>
                                  <p className="text-text-muted mt-1">123 Business Way, Suite 400<br />San Francisco, CA 94107</p>
                                  <p className="text-primary font-medium mt-2 flex items-center gap-1 cursor-pointer hover:underline">
                                    <Mail className="w-3 h-3" /> {order.customer.email}
                                  </p>
                                </div>
                              </div>
                              <div className="space-y-4">
                                <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider">Payment</h4>
                                <div className="text-sm">
                                  <p className="font-semibold text-dark">Visa ending in 4242</p>
                                  <p className="text-text-muted mt-1">Transaction ID: TXN_982348123</p>
                                  <p className="inline-flex items-center gap-1 px-2 py-0.5 bg-secondary/10 text-secondary rounded text-[10px] font-bold uppercase mt-2">Paid</p>
                                </div>
                              </div>
                              <div className="flex flex-col justify-between items-end">
                                <div className="space-y-2 text-right">
                                  <button className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                                    <FileText className="w-4 h-4" /> Download Invoice
                                  </button>
                                  <button className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                                    <ExternalLink className="w-4 h-4" /> View Full Details
                                  </button>
                                </div>
                                <div className="flex gap-2 mt-4">
                                  <button className="px-4 py-2 bg-white border border-border rounded-lg text-sm font-bold text-dark hover:bg-background transition-all">Refund</button>
                                  <button className="btn-primary text-sm px-6">Process Order</button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
