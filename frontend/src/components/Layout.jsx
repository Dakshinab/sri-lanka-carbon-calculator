import React from 'react';
import { Leaf } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Leaf className="text-green-600" size={32} />
            <div>
              <h1 className="text-xl font-bold text-green-800">EcoTravel Sri Lanka</h1>
              <p className="text-xs text-gray-600">Carbon Footprint Calculator</p>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;