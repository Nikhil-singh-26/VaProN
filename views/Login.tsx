import React, { useState } from 'react';
import { PREDEFINED_USERS, APP_NAME } from '../constants';
import { User, Role } from '../types';
import { Button, Input, GlassCard } from '../components/UI';
import { ArrowLeft, UserCircle, Key } from 'lucide-react';
import { motion } from 'framer-motion';

interface LoginProps {
  role: Role;
  onLogin: (user: User) => void;
  onBack: () => void;
}

export const Login: React.FC<LoginProps> = ({ role, onLogin, onBack }) => {
  const [step, setStep] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  const [formData, setFormData] = useState({ name: '', id: '', phone: '', location: '' });
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    // Mock Auth Logic
    if (role === 'CUSTOMER') {
      const found = PREDEFINED_USERS.CUSTOMER.find(u => u.id === formData.id);
      if (found) {
        onLogin({ ...found, role: 'CUSTOMER' } as User);
        return;
      }
      // If not found, check localStorage for new signups
      const localUsers = JSON.parse(localStorage.getItem('local_customers') || '[]');
      const localFound = localUsers.find((u: any) => u.id === formData.id);
      if (localFound) {
         onLogin(localFound);
         return;
      }
      setStep('SIGNUP'); // Force signup if not found
    } else if (role === 'MESS') {
      if (formData.id === PREDEFINED_USERS.MESS.id) onLogin({ ...PREDEFINED_USERS.MESS, role: 'MESS' } as User);
      else setError('Invalid Mess ID (Try E-31)');
    } else if (role === 'DELIVERY') {
      if (formData.id === PREDEFINED_USERS.DELIVERY.id) onLogin({ ...PREDEFINED_USERS.DELIVERY, role: 'DELIVERY' } as User);
      else setError('Invalid Delivery ID (Try KS)');
    } else if (role === 'ADMIN') {
      if (formData.id === PREDEFINED_USERS.ADMIN.id) onLogin({ ...PREDEFINED_USERS.ADMIN, role: 'ADMIN' } as User);
      else setError('Invalid Admin ID (Try VPNIKHIL180327)');
    }
  };

  const handleSignup = () => {
    if (!formData.name || !formData.id || !formData.phone) {
      setError('All fields required');
      return;
    }
    const newUser: User = { ...formData, role: 'CUSTOMER' };
    const localUsers = JSON.parse(localStorage.getItem('local_customers') || '[]');
    localStorage.setItem('local_customers', JSON.stringify([...localUsers, newUser]));
    onLogin(newUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900 via-purple-950 to-black z-0" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl" />

      <GlassCard className="w-full max-w-md z-10">
        <button onClick={onBack} className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-pink-400 mb-2">
            {role === 'CUSTOMER' ? 'Hungry?' : `${role} Portal`}
          </h1>
          <p className="text-gray-400">Welcome to {APP_NAME}</p>
        </div>

        {step === 'LOGIN' ? (
          <>
            <Input 
              label={role === 'CUSTOMER' ? "Username / ID" : "Partner ID"} 
              placeholder={role === 'CUSTOMER' ? "e.g. kirti" : "Enter ID"}
              value={formData.id}
              onChange={(e: any) => setFormData({...formData, id: e.target.value})} 
            />
            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
            <Button onClick={handleLogin} className="w-full">Login</Button>
            {role === 'CUSTOMER' && (
              <p className="text-center mt-4 text-gray-400 text-sm">
                New here? Try logging in with a new ID to Signup.
              </p>
            )}
          </>
        ) : (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
             <Input 
              label="Full Name" 
              placeholder="John Doe"
              value={formData.name}
              onChange={(e: any) => setFormData({...formData, name: e.target.value})} 
            />
            <Input 
              label="Phone Number" 
              placeholder="+91 98765..."
              value={formData.phone}
              onChange={(e: any) => setFormData({...formData, phone: e.target.value})} 
            />
             <Input 
              label="Location" 
              placeholder="e.g. Block A, Room 303"
              value={formData.location}
              onChange={(e: any) => setFormData({...formData, location: e.target.value})} 
            />
             {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
            <Button onClick={handleSignup} variant="success" className="w-full">Create Account</Button>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};