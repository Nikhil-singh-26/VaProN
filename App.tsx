import React, { useState, useEffect } from 'react';
import { Role, User } from './types';
import { Landing } from './views/Landing';
import { Login } from './views/Login';
import { CustomerDashboard } from './views/Customer';
import { MessDashboard } from './views/Mess';
import { DeliveryDashboard } from './views/Delivery';
import { AdminDashboard } from './views/Admin';
import { Button } from './components/UI';
import { LogOut } from 'lucide-react';
import { APP_NAME } from './constants';

const App = () => {
  const [currentRole, setCurrentRole] = useState<Role>('NONE');
  const [user, setUser] = useState<User | null>(null);

  // Simple Auth Persist Mock
  useEffect(() => {
    const savedUser = localStorage.getItem('active_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentRole(JSON.parse(savedUser).role);
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('active_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentRole('NONE');
    localStorage.removeItem('active_user');
  };

  const handleRoleSelect = (role: Role) => {
    setCurrentRole(role);
  };

  const handleBackToLanding = () => {
    setCurrentRole('NONE');
  };

  // Render Logic
  if (currentRole === 'NONE') {
    return <Landing onSelectRole={handleRoleSelect} />;
  }

  // Auth Screen if role selected but no user
  if (!user || user.role !== currentRole) {
    return <Login role={currentRole} onLogin={handleLogin} onBack={handleBackToLanding} />;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-indigo-500/30">
      {/* Global Navbar for Authenticated Users */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-slate-900/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
          {APP_NAME}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400 hidden md:block">
            Logged in as <span className="text-white font-medium">{user.role}</span>
          </span>
          <Button onClick={handleLogout} variant="secondary" className="!px-3 !py-2 text-xs flex items-center gap-2">
            <LogOut size={14} /> Logout
          </Button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-20 animate-in fade-in duration-500">
        {currentRole === 'CUSTOMER' && <CustomerDashboard user={user} />}
        {currentRole === 'MESS' && <MessDashboard user={user} />}
        {currentRole === 'DELIVERY' && <DeliveryDashboard user={user} />}
        {currentRole === 'ADMIN' && <AdminDashboard user={user} />}
      </main>
    </div>
  );
};

export default App;