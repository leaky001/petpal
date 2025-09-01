import React from 'react';
import TipCard from '../components/TipCard';

const tips = [
  { title: 'Hydration', description: 'Ensure fresh water is available at all times.' },
  { title: 'Daily Exercise', description: 'Walks and playtime keep your pet healthy.' },
];

const CareTipsPage = () => {
  return (
    <section className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Pet Care Tips 🐾</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {tips.map((tip, index) => (
          <TipCard key={index} tip={tip} />
        ))}
      </div>
    </section>
  );
};

export default CareTipsPage;
