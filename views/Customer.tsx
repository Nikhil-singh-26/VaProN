import React, { useState, useEffect } from 'react';
import { User, MealPlan } from '../types';
import { MEAL_PLANS } from '../constants';
import { GlassCard, Button } from '../components/UI';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MessageCircle, Star, ShoppingBag, MapPin, X, Bike, Home, Store, Calendar, CheckCircle } from 'lucide-react';

export const CustomerDashboard = ({ user: initialUser }: { user: User }) => {
  const [user, setUser] = useState(initialUser);
  const [activeTab, setActiveTab] = useState<'ONE' | 'FULL'>('ONE');
  const [selectedMeal, setSelectedMeal] = useState<'LUNCH' | 'DINNER'>('LUNCH');
  const [orderStatus, setOrderStatus] = useState<'NONE' | 'PLACED'>('NONE');
  const [showTracker, setShowTracker] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [deliveryProgress, setDeliveryProgress] = useState(0);
  const [chatMessages, setChatMessages] = useState<{text: string, from: 'ME' | 'DELIVERY'}[]>([]);
  const [markedDates, setMarkedDates] = useState<number[]>([]); // Dates skipped

  // Initialize state based on user subscription
  useEffect(() => {
    if (user.subscription) {
      setActiveTab(user.subscription.type);
      if (user.subscription.mealPreference) {
        setSelectedMeal(user.subscription.mealPreference);
      }
    }
  }, [user]);

  // Time Logic
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  
  // Rules: Lunch < 11:30, Dinner < 18:00
  const isLunchOpen = hours < 11 || (hours === 11 && minutes < 30);
  const isDinnerOpen = hours < 18; // 6 PM
  
  // Logic: Can only place today's order if subscribed AND time allows
  const canOrderToday = user.subscription 
    ? (activeTab === 'FULL' ? (isLunchOpen && isDinnerOpen) : (selectedMeal === 'LUNCH' ? isLunchOpen : isDinnerOpen))
    : false;

  const handleSubscribe = (planId: string) => {
    // Mock Subscription
    const newSubscription = {
      planId,
      type: activeTab,
      daysLeft: 30,
      mealPreference: activeTab === 'ONE' ? selectedMeal : undefined
    };
    
    // Update local user state
    const updatedUser = { ...user, subscription: newSubscription as any };
    setUser(updatedUser);
    
    // Update persistent storage so refresh keeps subscription
    const savedUserStr = localStorage.getItem('active_user');
    if (savedUserStr) {
        const saved = JSON.parse(savedUserStr);
        localStorage.setItem('active_user', JSON.stringify({ ...saved, subscription: newSubscription }));
    }
    
    // If user was created locally (not predefined), update that list too
    const localUsers = JSON.parse(localStorage.getItem('local_customers') || '[]');
    const idx = localUsers.findIndex((u: User) => u.id === user.id);
    if (idx !== -1) {
        localUsers[idx].subscription = newSubscription;
        localStorage.setItem('local_customers', JSON.stringify(localUsers));
    }
  };

  const handleOrder = () => {
    setOrderStatus('PLACED');
  };

  const handleOpenTracker = () => {
    setShowTracker(true);
    setDeliveryProgress(0); // Reset progress on open
  };

  const toggleDateSkip = (day: number) => {
    if (markedDates.includes(day)) {
      setMarkedDates(markedDates.filter(d => d !== day));
    } else {
      setMarkedDates([...markedDates, day]);
    }
  };

  // Simulate Delivery Progress
  useEffect(() => {
    let interval: any;
    if (showTracker && deliveryProgress < 100) {
      interval = setInterval(() => {
        setDeliveryProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + (100 / 300); 
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [showTracker, deliveryProgress]);

  const handleQuickReply = (msg: string) => {
    setChatMessages(prev => [...prev, { text: msg, from: 'ME' }]);
    setTimeout(() => {
      let reply = "OK";
      if (msg.includes("kab tak")) reply = "Reaching in 10 mins";
      setChatMessages(prev => [...prev, { text: reply, from: 'DELIVERY' }]);
    }, 1000);
  };

  const activePlanDetails = user.subscription 
    ? MEAL_PLANS.find(p => p.id === user.subscription?.planId) 
    : null;

  return (
    <div className="p-4 md:p-8 pb-32 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Hello, {user.name} 👋</h1>
          <p className="text-gray-400 text-sm flex items-center mt-1">
            <MapPin size={14} className="mr-1 text-indigo-400" /> {user.location || 'Unknown Location'}
          </p>
        </div>
        <div className="text-right">
            {user.subscription && (
                <div className="mb-2">
                    <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs px-2 py-1 rounded-md font-bold shadow-lg">
                        {user.subscription.daysLeft} Days Left
                    </span>
                </div>
            )}
          <div className="flex items-center justify-end text-yellow-400">
            <Star size={16} fill="currentColor" />
            <span className="ml-1 font-bold text-white">4.8</span>
          </div>
        </div>
      </div>

      {/* Subscription Status or Tabs */}
      {!user.subscription ? (
        <>
            <div className="mb-6">
                 <h2 className="text-xl font-bold mb-2">Choose your Plan</h2>
                 <p className="text-gray-400 text-sm">Select a subscription to start ordering.</p>
            </div>
            <div className="flex bg-white/5 p-1 rounded-xl mb-6 w-max mx-auto md:mx-0">
                <button 
                onClick={() => setActiveTab('ONE')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'ONE' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                One Meal / Day
                </button>
                <button 
                onClick={() => setActiveTab('FULL')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'FULL' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                Full Day Meal
                </button>
            </div>

            {activeTab === 'ONE' && (
                <div className="flex gap-4 mb-8 justify-center md:justify-start">
                <button 
                    onClick={() => setSelectedMeal('LUNCH')}
                    className={`flex items-center px-4 py-2 rounded-lg border ${selectedMeal === 'LUNCH' ? 'border-orange-500 bg-orange-500/20 text-orange-200' : 'border-white/10 text-gray-400'}`}
                >
                    ☀️ Lunch
                </button>
                <button 
                    onClick={() => setSelectedMeal('DINNER')}
                    className={`flex items-center px-4 py-2 rounded-lg border ${selectedMeal === 'DINNER' ? 'border-purple-500 bg-purple-500/20 text-purple-200' : 'border-white/10 text-gray-400'}`}
                >
                    🌙 Dinner
                </button>
                </div>
            )}
        </>
      ) : (
          <GlassCard className="mb-8 border-l-4 border-l-emerald-500 bg-gradient-to-r from-emerald-900/20 to-transparent">
              <div className="flex justify-between items-center">
                  <div>
                      <p className="text-gray-400 text-xs uppercase tracking-wide">Current Subscription</p>
                      <h2 className="text-2xl font-bold text-white mt-1">{activePlanDetails?.name}</h2>
                      <p className="text-emerald-400 text-sm mt-1 font-medium">
                          {user.subscription.type === 'FULL' ? 'Full Day Meal' : `One Meal (${user.subscription.mealPreference})`}
                      </p>
                  </div>
                  <Button onClick={() => setShowCalendar(true)} variant="secondary" className="flex items-center gap-2">
                      <Calendar size={18} /> Manage
                  </Button>
              </div>
          </GlassCard>
      )}

      {/* PLANS GRID (Only if not subscribed) */}
      {!user.subscription && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEAL_PLANS.map((plan) => (
            <GlassCard key={plan.id} className="relative overflow-hidden group hover:scale-[1.02] transition-transform">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${plan.color}`} />
                <div className="mb-4">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="text-gray-400 text-sm mt-2 min-h-[40px]">{plan.description}</p>
                </div>
                <div className="flex items-end justify-between mb-6">
                <div>
                    <p className="text-xs text-gray-500 uppercase">Monthly</p>
                    <p className="text-2xl font-bold text-white">
                    ₹{activeTab === 'ONE' ? plan.priceOne : plan.priceFull}
                    </p>
                </div>
                </div>
                <Button 
                    onClick={() => handleSubscribe(plan.id)}
                    className="w-full relative overflow-hidden"
                >
                    Subscribe Now
                </Button>
            </GlassCard>
            ))}
        </div>
      )}

      {/* DAILY ORDER ACTIONS (Only if subscribed) */}
      {user.subscription && orderStatus === 'NONE' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard className="flex flex-col items-center justify-center py-8 text-center">
                   <h3 className="text-xl font-bold mb-2">Today's Tiffin</h3>
                   <p className="text-gray-400 mb-6 text-sm">
                       {canOrderToday ? "Kitchen is open! Order your meal now." : "Ordering time is over for this slot."}
                   </p>
                   {/* Logic to show buttons based on plan */}
                   <div className="flex gap-4">
                       {(user.subscription.type === 'FULL' || user.subscription.mealPreference === 'LUNCH') && (
                           <Button 
                             onClick={handleOrder}
                             disabled={!isLunchOpen}
                             className={`min-w-[120px] ${!isLunchOpen ? 'opacity-50' : ''}`}
                             variant={isLunchOpen ? 'primary' : 'secondary'}
                           >
                               {isLunchOpen ? "Order Lunch" : "Lunch Closed"}
                           </Button>
                       )}
                       {(user.subscription.type === 'FULL' || user.subscription.mealPreference === 'DINNER') && (
                           <Button 
                             onClick={handleOrder}
                             disabled={!isDinnerOpen}
                             className={`min-w-[120px] ${!isDinnerOpen ? 'opacity-50' : ''}`}
                             variant={isDinnerOpen ? 'primary' : 'secondary'}
                           >
                               {isDinnerOpen ? "Order Dinner" : "Dinner Closed"}
                           </Button>
                       )}
                   </div>
                   {!canOrderToday && (
                       <p className="text-xs text-red-400 mt-4">
                           Lunch closes at 11:30 AM • Dinner closes at 6:00 PM
                       </p>
                   )}
              </GlassCard>
          </div>
      )}

      {/* Active Order Tracker */}
      {orderStatus === 'PLACED' && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <GlassCard className="border-emerald-500/50 bg-emerald-900/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-500/20 rounded-full text-emerald-400">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-white">Subscription Active</h3>
                  <p className="text-sm text-gray-400">Your meal is being prepared.</p>
                </div>
              </div>
              <Button onClick={handleOpenTracker} variant="success" className="w-full md:w-auto">
                 See when your tiffin is reaching
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* Calendar Modal */}
      <AnimatePresence>
          {showCalendar && (
              <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="w-full max-w-md"
                  >
                      <GlassCard className="!bg-slate-900 border-indigo-500/50">
                          <div className="flex justify-between items-center mb-6">
                              <h3 className="text-xl font-bold">Manage Schedule</h3>
                              <button onClick={() => setShowCalendar(false)}><X size={20} /></button>
                          </div>
                          
                          <div className="mb-4">
                              <p className="text-sm text-gray-400 mb-2">Tap dates to skip meals (Going Home?)</p>
                              <div className="grid grid-cols-7 gap-2 text-center">
                                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                                      <div key={d} className="text-xs font-bold text-gray-500">{d}</div>
                                  ))}
                                  {Array.from({length: 30}, (_, i) => i + 1).map(day => (
                                      <button 
                                        key={day}
                                        onClick={() => toggleDateSkip(day)}
                                        className={`
                                            aspect-square rounded-lg flex items-center justify-center text-sm transition-all
                                            ${markedDates.includes(day) 
                                                ? 'bg-red-500/20 text-red-400 border border-red-500/50' 
                                                : 'bg-white/5 hover:bg-white/10 text-white'}
                                        `}
                                      >
                                          {day}
                                      </button>
                                  ))}
                              </div>
                          </div>

                          <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl mb-4">
                              <span className="text-sm text-gray-300">Total Skipped Days</span>
                              <span className="font-bold text-white">{markedDates.length}</span>
                          </div>

                          <Button onClick={() => setShowCalendar(false)} className="w-full">
                              Confirm & Extend Subscription
                          </Button>
                      </GlassCard>
                  </motion.div>
              </div>
          )}
      </AnimatePresence>

      {/* Persistent Order/Chat/Map Panel */}
      <AnimatePresence>
        {showTracker && (
          <motion.div
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-4 right-4 md:right-8 md:bottom-8 w-[350px] z-50 cursor-grab active:cursor-grabbing"
          >
            <GlassCard className="!bg-slate-900/95 !backdrop-blur-xl border-indigo-500/30 overflow-hidden">
              <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
                <h4 className="font-bold text-indigo-300 flex items-center gap-2">
                   <div className={`w-2 h-2 rounded-full ${deliveryProgress >= 100 ? 'bg-emerald-500' : 'bg-orange-500 animate-pulse'}`} />
                   {deliveryProgress >= 100 ? 'Delivered' : 'On the way'}
                </h4>
                <button onClick={() => setShowTracker(false)}><X size={16} /></button>
              </div>

              {/* MAP SIMULATION */}
              <div className="relative h-32 bg-slate-800 rounded-xl mb-4 overflow-hidden border border-white/5 p-4 flex items-center">
                 <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                 
                 <div className="absolute left-8 right-8 top-1/2 h-1 bg-white/10 rounded-full" />
                 <div 
                    className="absolute left-8 top-1/2 h-1 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] rounded-full transition-all duration-100 ease-linear"
                    style={{ width: `calc(${deliveryProgress}% - 32px)`, maxWidth: 'calc(100% - 64px)' }} 
                 />

                 <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
                    <div className="bg-orange-500 p-1.5 rounded-full shadow-lg"><Store size={14} className="text-white" /></div>
                    <span className="text-[10px] text-gray-400 font-mono">Mess</span>
                 </div>

                 <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
                    <div className={`p-1.5 rounded-full shadow-lg transition-colors ${deliveryProgress >= 100 ? 'bg-emerald-500' : 'bg-gray-700'}`}>
                        <Home size={14} className="text-white" />
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono">You</span>
                 </div>

                 <motion.div 
                    className="absolute top-1/2 -translate-y-1/2 z-20"
                    style={{ left: `calc(1rem + ${deliveryProgress * 0.75}%)` }} 
                 >
                    <div className="bg-indigo-600 p-2 rounded-full shadow-xl shadow-indigo-500/50 border-2 border-slate-900 relative">
                        <Bike size={18} className="text-white" />
                        {deliveryProgress < 100 && (
                             <div className="absolute inset-0 rounded-full border border-white/50 animate-ping" />
                        )}
                    </div>
                 </motion.div>
              </div>

              {/* Chat Area */}
              <div className="h-40 overflow-y-auto mb-4 space-y-2 pr-2">
                {chatMessages.length === 0 && <p className="text-center text-xs text-gray-500 mt-8">Start conversation with delivery partner</p>}
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.from === 'ME' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] text-sm p-2 rounded-lg ${msg.from === 'ME' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 gap-2">
                <button 
                  onClick={() => handleQuickReply("Bhaiya tiffin kab tak aayega?")}
                  className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 p-2 rounded text-left transition-colors"
                >
                  "Bhaiya tiffin kab tak aayega?"
                </button>
                <button 
                  onClick={() => handleQuickReply("Bhaiya aaj tiffin E-30 me la dijiye")}
                  className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 p-2 rounded text-left transition-colors"
                >
                  "Bhaiya aaj tiffin E-30 me la dijiye"
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};