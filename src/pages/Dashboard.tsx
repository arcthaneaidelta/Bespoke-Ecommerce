import React from 'react';
import { 
  DollarSign, ShoppingBag, Cpu, Users, 
  ArrowRight, Plus, Download, Filter, Package 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import StatCard from '../components/StatCard';
import { ANALYTICS, ORDERS } from '../data/mockData';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark">System Overview</h1>
          <p className="text-text-muted mt-1">Welcome back, here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-white text-dark font-medium hover:bg-background transition-all">
            <Download className="w-4 h-4" />
            Export Data
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Order
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value="$124,500" 
          change={12.5} 
          icon={DollarSign} 
          delay={0.1}
        />
        <StatCard 
          title="Active Orders" 
          value="156" 
          change={8.2} 
          icon={ShoppingBag} 
          delay={0.2}
        />
        <StatCard 
          title="Hardware Units" 
          value="34" 
          change={-2.4} 
          icon={Cpu} 
          delay={0.3}
        />
        <StatCard 
          title="Total Customers" 
          value="89" 
          change={14.1} 
          icon={Users} 
          delay={0.4}
        />
      </div>

      {/* Charts & Secondary Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Revenue Chart */}
        <div className="lg:col-span-2 card-premium p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-dark">Revenue Growth</h3>
              <p className="text-sm text-text-muted">Hardware vs Software Performance</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full" />
                <span className="text-xs font-medium text-text-muted">Hardware</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-secondary rounded-full" />
                <span className="text-xs font-medium text-text-muted">Software</span>
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS.revenueData}>
                <defs>
                  <linearGradient id="colorHardware" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066FF" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0066FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSoftware" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00C48C" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00C48C" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E5E7EB', 
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="hardware" 
                  stroke="#0066FF" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorHardware)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="software" 
                  stroke="#00C48C" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorSoftware)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Notifications / Feed */}
        <div className="card-premium p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-dark">Recent Activity</h3>
            <button className="text-primary text-sm font-semibold hover:underline">View all</button>
          </div>
          <div className="space-y-6">
            {[
              { type: 'order', title: 'New order #5021', time: '2 mins ago', color: 'bg-primary' },
              { type: 'user', title: 'New customer registration', time: '15 mins ago', color: 'bg-secondary' },
              { type: 'system', title: 'Hardware update completed', time: '1 hour ago', color: 'bg-accent' },
              { type: 'order', title: 'Refund processed #4982', time: '3 hours ago', color: 'bg-red-500' },
              { type: 'user', title: 'Support ticket closed', time: '5 hours ago', color: 'bg-primary' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="flex items-start gap-4"
              >
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${item.color}`} />
                <div>
                  <p className="text-sm font-semibold text-dark">{item.title}</p>
                  <p className="text-xs text-text-muted mt-1">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-border">
            <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 bg-background hover:bg-primary/5 hover:text-primary transition-all rounded-xl text-center flex flex-col items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <Package className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold">Inventory</span>
              </button>
              <button className="p-3 bg-background hover:bg-secondary/5 hover:text-secondary transition-all rounded-xl text-center flex flex-col items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold">Customers</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="card-premium overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h3 className="text-lg font-bold text-dark">Recent Orders</h3>
          <button className="flex items-center gap-2 text-sm font-semibold text-primary">
            View Order History
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background/50 border-b border-border">
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ORDERS.slice(0, 5).map((order, i) => (
                <motion.tr 
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + (i * 0.05) }}
                  className="hover:bg-background/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-primary">#{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-xs font-bold">
                        {order.customer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-dark">{order.customer.name}</p>
                        <p className="text-xs text-text-muted">{order.customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-dark font-medium">Enterprise Suite v2</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      order.status === 'Delivered' ? 'bg-secondary/10 text-secondary' :
                      order.status === 'Processing' ? 'bg-primary/10 text-primary animate-pulse' :
                      'bg-accent/10 text-accent'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-bold text-dark">${order.total.toLocaleString()}</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
