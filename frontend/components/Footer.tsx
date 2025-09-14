
import React from 'react';
import { Icon } from './Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-green-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
               <div className="bg-white p-1 rounded-full">
                <Icon name="logo" className="w-8 h-8"/>
               </div>
               <span className="text-2xl font-bold">Vidya Setu</span>
            </div>
            <p className="text-gray-300">Vidya Setu: Bharat ka Bhavishya, Aapke Haathon Mein.</p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Useful Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-brand-green-light transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-green-light transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-green-light transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-green-light transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-green-light transition-colors">Terms and Conditions</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Follow us On</h3>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-green-light transition-colors"><Icon name="instagram" className="w-5 h-5"/></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-green-light transition-colors"><Icon name="facebook" className="w-5 h-5"/></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-green-light transition-colors"><Icon name="linkedin" className="w-5 h-5"/></a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-8 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Vidya Setu. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
