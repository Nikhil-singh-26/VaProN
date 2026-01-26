import React, { useState } from 'react';
import { User } from '../types';
import { GlassCard, Button, Input } from '../components/UI';
import { ChefHat, TrendingUp, Users } from 'lucide-react';

export const MessDashboard = ({ user }: { user: User }) => {
  const [lunchMenu, setLunchMenu] = useState("Rajma Chawal, Roti, Salad");
  const [dinnerMenu, setDinnerMenu] = useState("Aloo Gobhi, Dal Fry, Roti");
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveMenu = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
        <p className="text-gray-400">Partner ID: <span className="font-mono text-indigo-400">{user.id}</span></p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="flex items-center justify-between">
           <div>
             <p className="text-gray-400 text-sm">Today's Total Meals</p>
             <h3 className="text-3xl font-bold text-white mt-1">145</h3>
           </div>
           <div className="p-3 bg-indigo-500/20 rounded-full text-indigo-400">
             <ChefHat size={24} />
           </div>
        </GlassCard>
        <GlassCard className="flex items-center justify-between">
           <div>
             <p className="text-gray-400 text-sm">Monthly Count</p>
             <h3 className="text-3xl font-bold text-white mt-1">1,200</h3>
           </div>
           <div className="p-3 bg-emerald-500/20 rounded-full text-emerald-400">
             <TrendingUp size={24} />
           </div>
        </GlassCard>
        <GlassCard className="flex items-center justify-between opacity-50">
           <div>
             <p className="text-gray-400 text-sm">Active Subscribers</p>
             <h3 className="text-3xl font-bold text-white mt-1">Hidden</h3>
           </div>
           <div className="p-3 bg-purple-500/20 rounded-full text-purple-400">
             <Users size={24} />
           </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="border-t-4 border-t-orange-500">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="text-orange-400">☀️</span> Lunch Menu Update
          </h2>
          <textarea 
            className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white focus:ring-2 focus:ring-orange-500 focus:outline-none min-h-[100px]"
            value={lunchMenu}
            onChange={(e) => setLunchMenu(e.target.value)}
          />
        </GlassCard>

        <GlassCard className="border-t-4 border-t-indigo-500">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
             <span className="text-indigo-400">🌙</span> Dinner Menu Update
          </h2>
          <textarea 
            className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none min-h-[100px]"
            value={dinnerMenu}
            onChange={(e) => setDinnerMenu(e.target.value)}
          />
        </GlassCard>
      </div>

      <div className="mt-8 flex justify-end">
        <Button onClick={handleSaveMenu} variant="primary" className="w-full md:w-auto min-w-[200px]">
          {isSaved ? "Menu Updated!" : "Update Daily Menu"}
        </Button>
      </div>
    </div>
  );
};