import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, ShoppingCart, Package, Users, Cpu, 
  BarChart3, FileText, Settings, LogOut, ChevronLeft, ChevronRight,
  Search, Bell, Menu, User
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { label: "Commerce", items: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Products", icon: Package, path: "/products" },
    { label: "Orders", icon: ShoppingCart, path: "/orders" },
  ]},
  { label: "Management", items: [
    { label: "Customers", icon: Users, path: "/customers" },
    { label: "Hardware", icon: Cpu, path: "/hardware" },
  ]},
  { label: "Systems", items: [
    { label: "Analytics", icon: BarChart3, path: "/analytics" },
    { label: "CMS", icon: FileText, path: "/cms" },
    { label: "Settings", icon: Settings, path: "/settings" },
  ]}
];

interface SidebarProps {
  isCollapsed: boolean;
  toggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, toggle }) => {
  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 240 }}
      className="fixed left-0 top-0 h-screen bg-sidebar border-r border-border z-50 flex flex-col"
    >
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        {!isCollapsed && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold tracking-tight text-primary"
          >
            NEXUS
          </motion.span>
        )}
      </div>

      <nav className="flex-1 px-4 py-4 overflow-y-auto custom-scrollbar">
        {navItems.map((group, idx) => (
          <div key={idx} className="mb-8">
            {!isCollapsed && (
              <h3 className="px-4 text-xs font-semibold text-muted uppercase tracking-wider mb-4">
                {group.label}
              </h3>
            )}
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all group relative",
                    isActive ? "bg-primary/5 text-primary" : "text-text-muted hover:bg-black/5 hover:text-dark"
                  )}
                >
                  {({ isActive }) => (
                    <>
                      <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted group-hover:text-dark")} />
                      {!isCollapsed && <span className="font-medium">{item.label}</span>}
                      {isActive && (
                        <motion.div
                          layoutId="active-nav"
                          className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-primary rounded-r-full"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-border bg-background/50">
        <button
          onClick={toggle}
          className="flex items-center gap-3 w-full px-4 py-2.5 text-text-muted hover:bg-black/5 rounded-lg transition-all group"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          {!isCollapsed && <span className="font-medium">Collapse</span>}
        </button>
        <div className="mt-4 flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
            AD
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-dark">Admin User</span>
              <span className="text-xs text-muted">admin@demo.com</span>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
