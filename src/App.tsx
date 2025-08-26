import React from 'react';
import { Header } from './components/Header';
import { VennDiagram } from './components/VennDiagram';
import { ProcessFlow } from './components/ProcessFlow';
import { MLEngine } from './components/MLEngine';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <VennDiagram />
      <ProcessFlow />
      <MLEngine />
      
      <footer className="bg-purple-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-purple-200">© 2025 Business Intelligence Suite. Transforming data into actionable insights.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;