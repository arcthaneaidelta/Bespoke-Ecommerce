import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, AlertCircle } from 'lucide-react';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-8"
      >
        <AlertCircle className="w-12 h-12" />
      </motion.div>
      <h1 className="text-4xl font-black text-dark mb-4">404 - Page Not Found</h1>
      <p className="text-text-muted text-lg max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <button 
        onClick={() => navigate('/dashboard')}
        className="btn-primary flex items-center gap-2 px-8 py-3"
      >
        <Home className="w-4 h-4" />
        Return to Dashboard
      </button>
    </div>
  );
};

export default NotFound;
