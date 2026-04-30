import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { Download, Calendar, Filter, TrendingUp, DollarSign, Package, Users } from 'lucide-react';
import { ANALYTICS } from '../data/mockData';
import { motion } from 'framer-motion';

const COLORS = ['#0066FF', '#00C48C', '#FF6B35'];

const Analytics: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark">Business Intelligence</h1>
          <p className="text-text-muted mt-1">Deep dive into your commerce performance metrics.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-white text-dark font-medium hover:bg-background transition-all">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download Report
          </button>
        </div>
      </div>

      {/* Hero Metric Section */}
      <div className="card-premium p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <TrendingUp className="w-48 h-48 text-primary" />
        </div>
        <div className="relative z-10">
          <h3 className="text-sm font-bold text-text-muted uppercase tracking-widest mb-2">Monthly Recurring Revenue</h3>
          <div className="flex items-end gap-4 mb-8">
            <h2 className="text-5xl font-black text-dark tracking-tighter">${ANALYTICS.mrr.toLocaleString()}</h2>
            <div className="flex items-center gap-1 text-secondary font-bold pb-2">
              <TrendingUp className="w-4 h-4" />
              <span>+{ANALYTICS.growth}%</span>
            </div>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ANALYTICS.revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="month" hide />
                <YAxis hide />
                <Tooltip />
                <Line type="monotone" dataKey="hardware" stroke="#0066FF" strokeWidth={4} dot={false} />
                <Line type="monotone" dataKey="software" stroke="#00C48C" strokeWidth={4} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 4-Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Breakdown */}
        <div className="card-premium p-6">
          <h3 className="text-lg font-bold text-dark mb-6">Revenue Breakdown</h3>
          <div className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ANALYTICS.categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {ANALYTICS.categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-4 pr-12">
              {ANALYTICS.categoryDistribution.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <div>
                    <p className="text-sm font-bold text-dark">{item.name}</p>
                    <p className="text-xs text-text-muted">{item.value}% of total</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="card-premium p-6">
          <h3 className="text-lg font-bold text-dark mb-6">Top Performing Products</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={[
                { name: "Server Rack", val: 85 },
                { name: "Cloud Hub", val: 72 },
                { name: "Sentinel", val: 68 },
                { name: "Infinity", val: 54 },
                { name: "Core-X", val: 42 },
              ]}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="val" fill="#0066FF" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* SVG Map Section */}
      <div className="card-premium p-8">
        <h3 className="text-lg font-bold text-dark mb-8">Geographic Sales Distribution</h3>
        <div className="aspect-[2/1] bg-background/50 rounded-xl flex items-center justify-center border border-border relative overflow-hidden">
          {/* Simple USA SVG Mock */}
          <svg viewBox="0 0 1000 600" className="w-full h-full opacity-20">
            <path d="M150,100 L850,100 L850,500 L150,500 Z" fill="#0066FF" />
          </svg>
          <div className="absolute inset-0">
             {/* Random animated circles representing sales */}
             {[...Array(12)].map((_, i) => (
               <motion.div
                 key={i}
                 initial={{ scale: 0 }}
                 animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                 transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                 className="absolute w-8 h-8 rounded-full bg-primary/40 border border-primary/60"
                 style={{ 
                   left: `${15 + Math.random() * 70}%`, 
                   top: `${20 + Math.random() * 60}%` 
                 }}
               />
             ))}
          </div>
          <div className="absolute bottom-8 left-8 bg-white p-4 rounded-lg border border-border shadow-lg">
            <p className="text-xs font-bold text-text-muted uppercase mb-2">Primary Markets</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-semibold">California - $42.5k</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary" />
                <span className="text-sm font-semibold">New York - $38.2k</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="text-sm font-semibold">Texas - $29.8k</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
