
import React from 'react';
import { howItWorksSteps } from '../constants';

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">How it works</h2>
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          {howItWorksSteps.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center bg-gray-800 border-2 border-gold rounded-full text-gold text-2xl font-bold mb-4">{item.step}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-white/60">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
