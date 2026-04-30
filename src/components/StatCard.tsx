import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon: Icon, delay = 0 }) => {
  const isPositive = change > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="card-premium p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(change)}%
        </div>
      </div>
      <h3 className="text-text-muted text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-bold text-dark">{value}</p>
      
      {/* Mini sparkline mock */}
      <div className="mt-4 h-8 w-full flex items-end gap-[2px]">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${Math.random() * 100}%` }}
            transition={{ delay: delay + (i * 0.02), duration: 0.8 }}
            className={`flex-1 rounded-t-[1px] ${isPositive ? 'bg-secondary/20' : 'bg-accent/20'}`}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default StatCard;
