import React from 'react';

export const VennDiagram = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Collaboration between Traditional Human Intelligence and AI
          </h2>
        </div>
        
        <div className="relative flex justify-center items-center h-96">
          {/* Left Circle - Human Intelligence */}
          <div className="absolute left-8 w-72 h-72 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center text-white shadow-xl">
            <div className="text-center px-6">
              <h3 className="text-lg font-bold mb-3">Traditional NRM Expertise</h3>
              <div className="space-y-1 text-sm">
                <p>Price whitespaces</p>
                <p>Portfolio mix</p>
                <p>Trade Promotions</p>
                <p>MS/Competition Analysis</p>
              </div>
            </div>
          </div>

          {/* Center Circle - ProfitPulse */}
          <div className="relative z-10 w-72 h-72 bg-gradient-to-br from-purple-700 to-purple-800 rounded-full flex items-center justify-center text-white shadow-xl">
            <div className="text-center px-6">
              <h3 className="text-lg font-bold mb-3">Explainable NRM</h3>
              <div className="space-y-1 text-sm">
                <p>Actionable Insights</p>
                <p>TO Impact</p>
                <p>Simulations and War Games</p>
                <p>Short/Long Term Strategy</p>
                <p>Adoption</p>
              </div>
            </div>
          </div>

          {/* Right Circle - AI */}
          <div className="absolute right-8 w-72 h-72 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-xl">
            <div className="text-center px-6">
              <h3 className="text-lg font-bold mb-3">Next Generation ML</h3>
              <div className="space-y-1 text-sm">
                <p>Non-Linear Uplift Models</p>
                <p>Lever Attribution and Baseline</p>
                <p>Non-Linear Optimization</p>
                <p>Causality and Explainability</p>
                <p>Feedback Auto-tuning</p>
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute -top-8 left-20 text-gray-700 font-semibold">Human Intelligence</div>
          <div className="absolute -top-8 text-gray-700 font-semibold">ProfitPulse</div>
          <div className="absolute -top-8 right-20 text-gray-700 font-semibold">Artificial Intelligence</div>
        </div>
      </div>
    </section>
  );
};