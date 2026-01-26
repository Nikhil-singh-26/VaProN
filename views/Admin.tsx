import React from 'react';
import { User } from '../types';
import { MOCK_MESS_STATS, DELIVERY_BOYS, ExtendedMessStats } from '../constants';
import { GlassCard, Button } from '../components/UI';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, CartesianGrid } from 'recharts';
import { DollarSign, Users, Store, Plus, Star, Award } from 'lucide-react';

export const AdminDashboard = ({ user }: { user: User }) => {
  const totalRevenue = MOCK_MESS_STATS.reduce((acc, curr) => acc + curr.payout, 0);
  
  const COLORS = ['#6366f1', '#10b981', '#f59e0b'];

  // Transform data for the historical bar chart
  // We want: [ { name: 'Jan', Annapurna: 38000, Leaf: 68000 ... }, ... ]
  const historyData = ['Jan', 'Feb', 'Mar'].map(month => {
    const dataPoint: any = { name: month };
    MOCK_MESS_STATS.forEach(mess => {
        const monthData = mess.revenueHistory.find(h => h.month === month);
        if(monthData) dataPoint[mess.name] = monthData.revenue;
    });
    return dataPoint;
  });

  return (
    <div className="p-4 md:p-8 max-w-[1400px] mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Admin Portal</h1>
        <Button className="flex items-center gap-2" variant="primary">
            <Plus size={18} /> Add Mess
        </Button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="bg-gradient-to-br from-indigo-900/40 to-indigo-800/20">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-indigo-200 text-sm font-medium">Total Monthly Payout</p>
                    <h2 className="text-4xl font-bold text-white mt-2">₹{totalRevenue.toLocaleString()}</h2>
                </div>
                <div className="p-3 bg-white/10 rounded-lg"><DollarSign className="text-indigo-300" /></div>
            </div>
        </GlassCard>
        <GlassCard className="bg-gradient-to-br from-purple-900/40 to-purple-800/20">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-purple-200 text-sm font-medium">Total Customers</p>
                    <h2 className="text-4xl font-bold text-white mt-2">842</h2>
                </div>
                <div className="p-3 bg-white/10 rounded-lg"><Users className="text-purple-300" /></div>
            </div>
        </GlassCard>
        <GlassCard className="bg-gradient-to-br from-pink-900/40 to-pink-800/20">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-pink-200 text-sm font-medium">Active Messes</p>
                    <h2 className="text-4xl font-bold text-white mt-2">{MOCK_MESS_STATS.length}</h2>
                </div>
                <div className="p-3 bg-white/10 rounded-lg"><Store className="text-pink-300" /></div>
            </div>
        </GlassCard>
      </div>

      {/* MESS PERFORMANCE SCORECARD */}
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Award className="text-yellow-400" /> Mess Performance Scorecard
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
         {MOCK_MESS_STATS.map((mess, idx) => (
             <GlassCard key={mess.id} className="relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${idx === 0 ? 'from-indigo-500' : idx === 1 ? 'from-emerald-500' : 'from-orange-500'} opacity-10 rounded-full blur-xl -mr-6 -mt-6`} />
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h4 className="font-bold text-lg">{mess.name}</h4>
                        <span className="text-xs text-gray-400 font-mono">{mess.id}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded text-yellow-400 text-sm font-bold">
                        {mess.rating} <Star size={12} fill="currentColor" />
                    </div>
                </div>
                
                <div className="space-y-3">
                    <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                        <span className="text-gray-400">Meals Delivered</span>
                        <span className="font-mono">{mess.monthMeals}</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                        <span className="text-gray-400">Avg. Rating</span>
                        <span className="font-mono text-yellow-100">{mess.rating}/5.0</span>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                        <span className="text-gray-300 font-medium">Monthly Payout</span>
                        <span className="text-xl font-bold text-white">₹{mess.payout.toLocaleString()}</span>
                    </div>
                </div>
             </GlassCard>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Historical Revenue Chart */}
        <GlassCard className="lg:col-span-2 min-h-[400px]">
            <h3 className="font-bold text-lg mb-6">3-Month Revenue History</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={historyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} 
                        itemStyle={{ color: '#fff' }}
                    />
                    <Legend />
                    <Bar dataKey="Annapurna Mess" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Leaf Mess" fill="#10b981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Prince Mess" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </GlassCard>

        {/* Pie Chart */}
        <GlassCard>
            <h3 className="font-bold text-lg mb-2">Market Share (Volume)</h3>
            <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={MOCK_MESS_STATS}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="monthMeals"
                        >
                            {MOCK_MESS_STATS.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
                {MOCK_MESS_STATS.map((mess, idx) => (
                    <div key={mess.id} className="flex justify-between text-sm">
                        <span className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                            {mess.name}
                        </span>
                        <span className="text-gray-400">{mess.monthMeals} meals</span>
                    </div>
                ))}
            </div>
        </GlassCard>
      </div>

      {/* Delivery Table */}
      <GlassCard>
        <h3 className="font-bold text-lg mb-4">Delivery Network Status</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-white/10 text-gray-400 text-sm">
                        <th className="pb-3 pl-2">Name</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3">Current Queue</th>
                        <th className="pb-3">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {DELIVERY_BOYS.map((boy, i) => (
                        <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                            <td className="py-3 pl-2 font-medium">{boy.name}</td>
                            <td className="py-3">
                                <span className={`px-2 py-1 rounded text-xs ${boy.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-700 text-gray-400'}`}>
                                    {boy.status}
                                </span>
                            </td>
                            <td className="py-3">{boy.currentOrders} orders</td>
                            <td className="py-3 text-indigo-400 text-sm cursor-pointer hover:underline">View</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </GlassCard>
    </div>
  );
};