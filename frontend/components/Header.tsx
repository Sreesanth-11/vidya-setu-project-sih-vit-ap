import React, { useState, useEffect, useRef } from 'react';
import type { User, Page } from '../types';
import { Icon } from './Icon';

interface HeaderProps {
  user: User;
  activePage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

const NavItem: React.FC<{
  label: string;
  onClick: () => void;
  isActive: boolean;
}> = ({ label, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-md font-medium transition-colors relative ${
      isActive ? 'text-brand-green-dark' : 'text-gray-500 hover:text-brand-text'
    }`}
  >
    {label}
    {isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-1 bg-brand-green-dark rounded-full"></span>}
  </button>
);

const StatPill: React.FC<{ icon: 'fire' | 'coin'; value: number | string; color: string }> = ({ icon, value, color }) => (
  <div className={`flex items-center space-x-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm ${color}`}>
    <Icon name={icon} className="w-5 h-5" />
    <span className="font-bold text-sm">{value}</span>
  </div>
);

const ProfileDropdown: React.FC<{ user: User, onNavigate: (page: Page) => void, onLogout: () => void }> = ({ user, onNavigate, onLogout }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const DropdownItem: React.FC<{ icon: 'profile' | 'store' | 'logout' | 'settings'; label: string; onClick: () => void }> = ({ icon, label, onClick }) => (
        <button onClick={onClick} className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
            <Icon name={icon} className="w-5 h-5 mr-3 text-gray-500"/>
            <span>{label}</span>
        </button>
    );

    return (
        <div className="relative" ref={dropdownRef}>
            <img 
              src={user.avatarUrl} 
              alt="User Avatar" 
              className="w-12 h-12 rounded-full border-2 border-brand-green-light cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            />
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-50 py-1 border border-gray-100">
                    <DropdownItem icon="profile" label="My Profile" onClick={() => { onNavigate('profile'); setIsOpen(false); }}/>
                    <DropdownItem icon="store" label="Coin Store" onClick={() => { onNavigate('store'); setIsOpen(false); }}/>
                    <div className="border-t border-gray-100 my-1"></div>
                    <DropdownItem icon="logout" label="Logout" onClick={onLogout}/>
                </div>
            )}
        </div>
    );
};


export const Header: React.FC<HeaderProps> = ({ user, activePage, onNavigate, onLogout }) => {
  return (
    <header className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-lg shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <Icon name="logo" className="w-10 h-10" />
            <span className="text-2xl font-bold text-brand-green-dark">Vidya Setu</span>
          </div>

          <nav className="hidden md:flex items-center space-x-2 bg-white/70 border border-gray-200 rounded-full p-1 shadow-sm">
            <NavItem label="Home" onClick={() => onNavigate('home')} isActive={activePage === 'home'} />
            <NavItem label="Courses" onClick={() => onNavigate('courses')} isActive={activePage === 'courses'} />
            <NavItem label="Profile" onClick={() => onNavigate('profile')} isActive={activePage === 'profile'} />
          </nav>

          <div className="flex items-center space-x-3">
            <StatPill icon="fire" value={`${user.streak} Days`} color="text-orange-500" />
            <StatPill icon="coin" value={`${user.coins} Coins`} color="text-yellow-500" />
            <ProfileDropdown user={user} onNavigate={onNavigate} onLogout={onLogout} />
          </div>
        </div>
      </div>
    </header>
  );
};