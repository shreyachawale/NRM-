import React from 'react';
import { Brain } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center mb-6">
          <Brain className="w-10 h-10 mr-3" />
          <h1 className="text-4xl font-bold">Business Intelligence Suite</h1>
        </div>
        <p className="text-lg text-purple-100 max-w-2xl mx-auto">
          Advanced analytics and machine learning solutions for revenue optimization and strategic decision making
        </p>
      </div>
    </header>
  );
};