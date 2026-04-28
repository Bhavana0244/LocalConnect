import React from 'react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';

const featured = [
  { id: 1, title: 'Plumbing - Fix leaks', price: 45, category: 'Plumbing' },
  { id: 2, title: 'Electrician - Wiring', price: 60, category: 'Electrician' },
  { id: 3, title: 'Home Tutoring', price: 30, category: 'Tutor' }
];

export default function Home() {
  return (
    <div className="space-y-14 py-12">
      <Hero />

      <section>
        <h2 className="text-2xl font-semibold mb-6">Featured Freelancers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((s) => (
            <ServiceCard key={s.id} title={s.title} price={s.price} category={s.category} />
          ))}
        </div>
      </section>
    </div>
  );
}
