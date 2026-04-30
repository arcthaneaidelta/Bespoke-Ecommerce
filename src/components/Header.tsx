import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Search, Bell, User, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <header className="h-16 bg-white border-b border-border px-8 flex items-center justify-between sticky top-0 z-40">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm">
        <Link to="/dashboard" className="text-muted hover:text-primary transition-colors">Dashboard</Link>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          return (
            <React.Fragment key={name}>
              <ChevronRight className="w-4 h-4 text-border" />
              {isLast ? (
                <span className="font-semibold text-dark capitalize">{name}</span>
              ) : (
                <Link to={routeTo} className="text-muted hover:text-primary transition-colors capitalize">{name}</Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-6">
        <div className="relative group hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Global search..."
            className="pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 text-muted hover:bg-background rounded-lg transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border-2 border-white" />
          </motion.button>

          <div className="w-px h-6 bg-border mx-2" />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-background rounded-full transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div className="hidden sm:block text-left mr-2">
              <p className="text-sm font-semibold text-dark leading-none">Admin Demo</p>
              <p className="text-[10px] text-muted uppercase tracking-wider mt-1">Super Admin</p>
            </div>
          </motion.button>
        </div>
      </div>
    </header>
  );
};

export default Header;
