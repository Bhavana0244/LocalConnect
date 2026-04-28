import React from 'react';

export default function ServiceCard({ title, price, category }: { title: string; price: number; category: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-gray-500">{category}</p>
        </div>
        <div className="text-primary font-bold">${price}</div>
      </div>
      <p className="text-sm text-gray-600">Experienced and vetted professional available for bookings.</p>
    </div>
  );
}
