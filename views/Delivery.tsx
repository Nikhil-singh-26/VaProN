import React, { useState } from 'react';
import { User } from '../types';
import { DELIVERY_CUSTOMERS } from '../constants';
import { GlassCard, Input, Button } from '../components/UI';
import { Navigation, MessageSquare, CheckCircle, Map } from 'lucide-react';

export const DeliveryDashboard = ({ user }: { user: User }) => {
  const [view, setView] = useState<'LIST' | 'MESS_OVERVIEW'>('LIST');
  const [chatOpen, setChatOpen] = useState<string | null>(null);
  const [msgInput, setMsgInput] = useState('');
  const [msgSent, setMsgSent] = useState(false);

  const handleSend = () => {
    setMsgSent(true);
    setMsgInput('');
    setTimeout(() => {
        setMsgSent(false);
        setChatOpen(null);
    }, 1500);
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">{user.name}</h1>
          <p className="text-emerald-400 text-sm font-medium flex items-center gap-1">
             <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> On Duty
          </p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-lg">
          <button onClick={() => setView('LIST')} className={`p-2 rounded ${view === 'LIST' ? 'bg-indigo-600' : 'hover:bg-white/10'}`}>
            <Navigation size={20} />
          </button>
          <button onClick={() => setView('MESS_OVERVIEW')} className={`p-2 rounded ${view === 'MESS_OVERVIEW' ? 'bg-indigo-600' : 'hover:bg-white/10'}`}>
            <Map size={20} />
          </button>
        </div>
      </div>

      {view === 'MESS_OVERVIEW' ? (
        <div className="space-y-4">
           <h2 className="text-xl font-bold mb-4">Pickup Overview</h2>
           <GlassCard className="flex justify-between items-center border-l-4 border-l-orange-500">
              <div>
                <h3 className="font-bold">Annapurna Mess</h3>
                <p className="text-xs text-gray-400">Rajma Chawal Prepared</p>
              </div>
              <div className="text-2xl font-bold">3 Meals</div>
           </GlassCard>
           <GlassCard className="flex justify-between items-center border-l-4 border-l-green-500">
              <div>
                <h3 className="font-bold">Leaf Mess</h3>
                <p className="text-xs text-gray-400">Mixed Veg Prepared</p>
              </div>
              <div className="text-2xl font-bold">7 Meals</div>
           </GlassCard>
           <GlassCard className="flex justify-between items-center border-l-4 border-l-blue-500">
              <div>
                <h3 className="font-bold">Prince Mess</h3>
                <p className="text-xs text-gray-400">Paneer Prepared</p>
              </div>
              <div className="text-2xl font-bold">4 Meals</div>
           </GlassCard>
        </div>
      ) : (
        <div className="space-y-4">
          {DELIVERY_CUSTOMERS.map((cust, idx) => (
            <GlassCard key={idx} className="flex items-center justify-between group">
               <div className="flex items-start gap-4">
                 <div className="bg-indigo-500/20 w-10 h-10 rounded-full flex items-center justify-center text-indigo-300 font-bold shrink-0">
                    {cust.location.substring(0,2)}
                 </div>
                 <div>
                   <h3 className="font-bold text-white">{cust.name}</h3>
                   <p className="text-sm text-gray-400">{cust.location} • <span className="text-indigo-400">{cust.plan}</span></p>
                 </div>
               </div>
               <div className="flex gap-2">
                 <button 
                    onClick={() => setChatOpen(cust.name)}
                    className="p-3 bg-white/5 rounded-full hover:bg-white/10 relative"
                 >
                    <MessageSquare size={18} />
                    {/* Mock Red Dot for Vikalp */}
                    {cust.name.includes('Vikalp') && (
                        <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#0f172a]" />
                    )}
                 </button>
                 <button className="p-3 bg-emerald-500/20 text-emerald-400 rounded-full hover:bg-emerald-500/30">
                    <CheckCircle size={18} />
                 </button>
               </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4">
            <GlassCard className="w-full max-w-md !bg-gray-900 border-indigo-500/50">
                <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                    <h3 className="font-bold">Chat with {chatOpen}</h3>
                    <button onClick={() => setChatOpen(null)} className="text-gray-400 hover:text-white">Close</button>
                </div>
                <div className="h-40 bg-black/20 rounded-lg mb-4 p-4 flex items-center justify-center text-gray-500 text-sm">
                    No previous messages
                </div>
                {msgSent ? (
                    <div className="text-center text-green-400 py-4 font-bold animate-pulse">Message Sent!</div>
                ) : (
                    <div className="flex gap-2">
                        <input 
                            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 text-white focus:outline-none focus:border-indigo-500"
                            placeholder="Type a message..."
                            value={msgInput}
                            onChange={(e) => setMsgInput(e.target.value)}
                        />
                        <Button onClick={handleSend} disabled={!msgInput} className="px-4 py-2">Send</Button>
                    </div>
                )}
            </GlassCard>
        </div>
      )}
    </div>
  );
};