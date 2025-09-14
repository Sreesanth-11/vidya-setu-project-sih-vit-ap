import React, { useState, useEffect } from 'react';
import { Icon } from '../components/Icon';
import type { Page } from '../types';

interface LoginPageProps {
  onLogin: (email: string, pass: string) => void;
  onNavigate: (page: Page) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg px-4">
      <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl w-full">
        <div className="hidden md:block">
          <img src="https://i.imgur.com/V25c15m.png" alt="E-learning illustration" className="w-full h-auto" />
        </div>
        <div className="w-full max-w-md mx-auto">
            <div className="text-center mb-8">
                 <div className="flex items-center justify-center space-x-2 cursor-pointer mb-4">
                    <Icon name="logo" className="w-12 h-12" />
                    <span className="text-3xl font-bold text-brand-green-dark">Vidya Setu</span>
                </div>
                <h1 className="text-2xl font-bold text-brand-text">Welcome Back!</h1>
                <p className="text-gray-500">Login to continue your learning journey.</p>
            </div>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 space-y-6">
                <div>
                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                    <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full p-3 bg-white border border-gray-200 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-brand-green-light focus:border-brand-green-light focus:outline-none placeholder-gray-400"
                    placeholder="you@example.com"
                    required
                    />
                </div>
                <div>
                    <label className="text-sm font-medium text-gray-700">Password</label>
                    <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1 w-full p-3 bg-white border border-gray-200 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-brand-green-light focus:border-brand-green-light focus:outline-none placeholder-gray-400"
                    placeholder="••••••••"
                    required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-brand-green-light text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-transform hover:scale-105 hover:bg-brand-green-dark"
                >
                    Login
                </button>

                <p className="text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <button type="button" onClick={() => onNavigate('signup')} className="font-semibold text-brand-green-dark hover:underline">
                        Sign up
                    </button>
                </p>
            </form>
        </div>
      </div>
    </div>
  );
};