
import React from 'react';
import { features } from '../constants';

const FeatureCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
    <div className="bg-gray-900/30 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-gold hover:bg-gray-900/50">
        <h3 className="text-xl font-bold text-gold mb-3">{title}</h3>
        <p className="text-white/70 leading-relaxed">{description}</p>
    </div>
);

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Features</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">Blend automated AI-driven enhancements with architectural controls.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} title={feature.title} description={feature.description} />
          ))}
        </div>
      </div>
    </section>
  );
};