import React, { useState, useEffect } from 'react';
import { Lock, KeyRound, User, LogOut, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const AuthGuard = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check session or local storage on load
    const authSession = sessionStorage.getItem('portfolio_auth_token');
    const authLocal = localStorage.getItem('portfolio_auth_token');
    if (authSession === 'authenticated' || authLocal === 'authenticated') {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Verification strictly based on user requirements: username = hariom7765, password = admin
    if (username.trim() === 'hariom7765' && password === 'admin') {
      setIsAuthenticated(true);
      sessionStorage.setItem('portfolio_auth_token', 'authenticated');
      localStorage.setItem('portfolio_auth_token', 'authenticated');
    } else {
      setError('Invalid username or password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('portfolio_auth_token');
    localStorage.removeItem('portfolio_auth_token');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-100">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-cyan-400 animate-pulse" />
          <span className="text-sm font-mono text-slate-400">Verifying access...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden bg-radial-glow">
        
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="w-full max-w-md glass-card p-8 rounded-3xl border border-slate-800/80 shadow-2xl relative z-10 space-y-6">
          
          {/* Header Icon */}
          <div className="text-center space-y-3">
            <div className="inline-flex p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-1">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-100">
              Protected Portfolio Access
            </h1>
            <p className="text-xs text-slate-400">
              This portfolio is currently restricted. Please log in with authorized credentials to view the website.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Username Input */}
            <div>
              <label htmlFor="auth-username" className="block text-xs font-semibold uppercase text-slate-300 mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  id="auth-username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-mono"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="auth-password" className="block text-xs font-semibold uppercase text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  id="auth-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-mono"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 active:scale-[0.99] transition-all"
            >
              <span>Unlock Website</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 border-t border-slate-800/80 text-center">
            <span className="text-[11px] font-mono text-slate-500">
              Hari om pandey | Secured Client Gate
            </span>
          </div>

        </div>
      </div>
    );
  }

  // Pass logout handler to children if needed
  return (
    <>
      {/* Top Floating Lock Control Banner */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-rose-400 hover:border-rose-500/30 text-xs font-semibold backdrop-blur-md shadow-lg transition-all active:scale-95"
          title="Lock website"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Lock Site</span>
        </button>
      </div>

      {children}
    </>
  );
};

export default AuthGuard;
