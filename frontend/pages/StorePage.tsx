import React, { useState } from 'react';
import type { User, StoreItem } from '../types';
import { Icon } from '../components/Icon';

interface StorePageProps {
  user: User;
  items: StoreItem[];
  onRedeem: (itemId: string, cost: number) => void;
}

const StoreItemCard: React.FC<{ item: StoreItem; userCoins: number; onRedeem: (itemId: string, cost: number) => void }> = ({ item, userCoins, onRedeem }) => {
    const canAfford = userCoins >= item.cost;
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col transition-transform hover:scale-105 hover:shadow-lg">
            <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-bold text-lg text-brand-text">{item.name}</h3>
                <p className="text-sm text-gray-500 mt-1 flex-grow">{item.description}</p>
                <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center space-x-1 font-bold text-yellow-500">
                        <Icon name="coin" className="w-5 h-5" />
                        <span>{item.cost}</span>
                    </div>
                    <button
                        onClick={() => onRedeem(item.id, item.cost)}
                        disabled={!canAfford}
                        className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                            canAfford 
                            ? 'bg-brand-green-light text-white shadow' 
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                    >
                        Redeem
                    </button>
                </div>
            </div>
        </div>
    );
}

export const StorePage: React.FC<StorePageProps> = ({ user, items, onRedeem }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col sm:flex-row justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-brand-text">Coin Redemption Store</h1>
                <p className="text-gray-500 mt-1">Spend your hard-earned coins on exclusive rewards!</p>
            </div>
            <div className="mt-4 sm:mt-0 bg-yellow-100 text-yellow-700 font-bold text-lg px-6 py-3 rounded-full flex items-center space-x-2">
                 <span>Your Balance:</span>
                 <div className="flex items-center space-x-1">
                    <Icon name="coin" className="w-6 h-6"/>
                    <span>{user.coins}</span>
                 </div>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map(item => (
                <StoreItemCard key={item.id} item={item} userCoins={user.coins} onRedeem={onRedeem} />
            ))}
        </div>
    </div>
  );
};
