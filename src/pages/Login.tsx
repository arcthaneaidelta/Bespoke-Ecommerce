import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[420px] relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 mb-4">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-3xl font-black text-dark tracking-tight">NEXUS</h1>
          <p className="text-text-muted font-medium mt-1 uppercase tracking-widest text-[10px]">Secure Admin Portal</p>
        </div>

        <div className="card-premium p-8 shadow-2xl">
          <h2 className="text-xl font-bold text-dark mb-2">Welcome Back</h2>
          <p className="text-sm text-text-muted mb-8">Enter your credentials to access your dashboard.</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-dark">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  defaultValue="admin@demo.com"
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-dark">Password</label>
                <button type="button" className="text-xs font-bold text-primary hover:underline">Forgot password?</button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
                <input 
                  type="password" 
                  defaultValue="demo1234"
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full btn-primary py-3 flex items-center justify-center gap-2 group shadow-xl shadow-primary/20"
            >
              {isLoading ? (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                />
              ) : (
                <>
                  Sign In to System
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="flex items-center gap-3 p-4 bg-background/50 rounded-xl border border-border border-dashed">
              <ShieldCheck className="w-5 h-5 text-secondary" />
              <div className="text-xs">
                <p className="font-bold text-dark italic">Demo Access Enabled</p>
                <p className="text-text-muted mt-0.5">admin@demo.com / demo1234</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center mt-8 text-xs text-text-muted">
          &copy; 2024 Nexus Intelligence Systems. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
