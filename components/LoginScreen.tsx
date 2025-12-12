import React from 'react';
import { UserProfile } from '../types';
import { MOCK_USERS } from '../constants';
import { LogIn, Plus, Disc } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: UserProfile) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-red-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-4xl w-full z-10 flex flex-col md:flex-row gap-8 items-center">
        
        {/* Left Side: Brand */}
        <div className="flex-1 text-center md:text-left">
          <div className="inline-block p-4 rounded-full bg-white/5 border border-white/10 mb-6 animate-spin-slow">
            <Disc size={48} className="text-red-500" />
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter mb-4">
            PRODUCER<span className="text-red-600">SUITE</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-md">
            The all-in-one operating system for modern music producers. Analytics, Workflows, and Credits in one place.
          </p>
        </div>

        {/* Right Side: Account Switcher */}
        <div className="flex-1 w-full max-w-md bg-[#121218] border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-6">Select Account</h2>
          
          <div className="space-y-3 mb-8">
            {MOCK_USERS.map((user) => (
              <button
                key={user.id}
                onClick={() => onLogin(user)}
                className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group border border-transparent hover:border-white/10 text-left"
              >
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-transparent group-hover:ring-red-500 transition-all"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-white">{user.name}</h3>
                  <p className="text-xs text-gray-500">{user.handle}</p>
                </div>
                <div className="text-gray-600 group-hover:text-white transition-colors">
                  <LogIn size={20} />
                </div>
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10">
            <button className="w-full py-3 border border-dashed border-gray-700 text-gray-400 rounded-xl hover:border-white/30 hover:text-white transition-all flex items-center justify-center gap-2 text-sm font-medium">
              <Plus size={16} /> Add Another Account
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginScreen;