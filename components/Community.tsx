
import React from 'react';
import { communityFeatures } from '../constants';

export const Community: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Community & Social</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">Share your work, get feedback, and discover inspiring designs from a global community of creators.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-10">
          {communityFeatures.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-gray-900/20 rounded-lg">
              <h3 className="text-xl font-semibold text-gold mb-3">{feature.title}</h3>
              <p className="text-white/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};