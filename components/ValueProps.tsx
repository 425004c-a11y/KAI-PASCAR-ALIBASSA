import React from 'react';
import { valueProps } from '../constants';

export const ValueProps: React.FC = () => {
  return (
    <section className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
          {valueProps.map((prop, index) => (
            <div key={index}>
              <h3 className="text-2xl font-bold mb-3 text-gold">{prop.title}</h3>
              <p className="text-white/70 leading-relaxed">{prop.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};