import React from 'react';
import { Role } from '../types';
import { motion } from 'framer-motion';
import { Users, ChefHat, Truck, ShieldCheck } from 'lucide-react';
import { APP_NAME, TAGLINE } from '../constants';

interface LandingProps {
  onSelectRole: (role: Role) => void;
}

export const Landing: React.FC<LandingProps> = ({ onSelectRole }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const roles: { id: Role; label: string; icon: any; color: string }[] = [
    { id: 'CUSTOMER', label: 'Customer', icon: Users, color: 'from-blue-500 to-cyan-500' },
    { id: 'MESS', label: 'Mess Partner', icon: ChefHat, color: 'from-orange-500 to-amber-500' },
    { id: 'DELIVERY', label: 'Delivery', icon: Truck, color: 'from-emerald-500 to-green-500' },
    { id: 'ADMIN', label: 'Admin Portal', icon: ShieldCheck, color: 'from-purple-600 to-indigo-600' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-slate-900">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543353071-873f1753ade2?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 blur-sm pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent pointer-events-none" />

      <div className="relative z-10 text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4"
        >
          {APP_NAME}
        </motion.h1>
        <p className="text-gray-400 text-lg">{TAGLINE}</p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl"
      >
        {roles.map((r) => (
          <motion.button
            key={r.id}
            variants={item}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectRole(r.id)}
            className={`group relative overflow-hidden rounded-2xl p-8 text-left transition-all bg-gray-800/40 backdrop-blur-md border border-white/10 hover:border-white/20 hover:bg-gray-800/60`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${r.color} opacity-10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:opacity-20 transition-opacity`} />
            
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{r.label}</h2>
                <p className="text-gray-400 text-sm">Enter Dashboard &rarr;</p>
              </div>
              <div className={`p-4 rounded-xl bg-gradient-to-br ${r.color} shadow-lg`}>
                <r.icon size={32} className="text-white" />
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};