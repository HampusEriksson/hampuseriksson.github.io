import React, { useState } from 'react';
import { UsersIcon, HandIcon } from '../components/Icons';

interface LandingProps {
  onStartHost: () => void;
  onJoinRoom: (code: string, name: string) => void;
}

export const Landing: React.FC<LandingProps> = ({ onStartHost, onJoinRoom }) => {
  const [mode, setMode] = useState<'SELECT' | 'JOIN'>('SELECT');
  const [joinCode, setJoinCode] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCode || !name) {
      setError("Please fill in both fields");
      return;
    }
    onJoinRoom(joinCode.toUpperCase(), name);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-600 text-white rounded-2xl shadow-lg shadow-brand-200 mb-4 transform -rotate-6">
            <HandIcon className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">HelpList</h1>
          <p className="text-slate-500 mt-2 text-lg">Classroom queues made simple.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden">
          {mode === 'SELECT' ? (
            <div className="p-8 space-y-4">
              <button 
                onClick={onStartHost}
                className="w-full group p-6 border-2 border-brand-100 hover:border-brand-500 bg-brand-50/50 hover:bg-brand-50 rounded-2xl transition-all duration-300 text-left flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-sm group-hover:scale-110 transition-transform">
                  <UsersIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-brand-900">Start a HelpList</h3>
                  <p className="text-sm text-brand-700/70">For Teachers & Hosts</p>
                </div>
              </button>

              <button 
                onClick={() => setMode('JOIN')}
                className="w-full group p-6 border-2 border-slate-100 hover:border-slate-400 bg-white hover:bg-slate-50 rounded-2xl transition-all duration-300 text-left flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 shadow-sm group-hover:scale-110 transition-transform">
                  <HandIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">Join a HelpList</h3>
                  <p className="text-sm text-slate-500">For Students</p>
                </div>
              </button>
            </div>
          ) : (
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                 <h2 className="text-xl font-bold text-slate-800">Join Room</h2>
                 <button onClick={() => setMode('SELECT')} className="text-sm text-slate-400 hover:text-slate-600">Back</button>
              </div>

              <form onSubmit={handleJoin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Room Code</label>
                  <input 
                    type="text" 
                    value={joinCode}
                    onChange={e => setJoinCode(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all font-mono uppercase tracking-widest text-center text-lg"
                    placeholder="ABCD"
                    maxLength={6}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <button 
                  type="submit"
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-200 transition-all transform hover:-translate-y-0.5"
                >
                  Join Room
                </button>
              </form>
            </div>
          )}
        </div>

        <p className="text-center text-slate-400 text-sm mt-8">
          Powered by Gemini AI for smarter assistance.
        </p>
      </div>
    </div>
  );
};
