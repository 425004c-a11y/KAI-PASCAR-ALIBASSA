
import React from 'react';
import { techNotes } from '../constants';

export const TechSecurity: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">Technical & Security</h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
            {techNotes.map((note, index) => (
                <div key={index}>
                <h3 className="font-semibold text-gold text-lg mb-2">{note.title}</h3>
                <p className="text-white/60">{note.description}</p>
                </div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
};
