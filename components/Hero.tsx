import React from 'react';
import SearchBar from './SearchBar';

export default function Hero() {
  return (
    <section className="pt-12 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-5xl font-extrabold leading-tight mb-4">Find trusted local freelancers near you</h1>
          <p className="text-gray-600 mb-6">Hire plumbers, tutors, designers and more. Fast booking, secure payments, and trusted reviews.</p>
          <div className="flex gap-4 mb-6">
            <a className="bg-primary text-white px-6 py-3 rounded-2xl shadow-lg">Get started</a>
            <a className="border border-gray-200 px-6 py-3 rounded-2xl">How it works</a>
          </div>
          <SearchBar />
        </div>

        <div className="relative">
          <div className="bg-gradient-to-br from-white to-soft rounded-2xl shadow-2xl p-6 glass">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Alex Freelancer</h3>
                  <p className="text-sm text-gray-500">Plumbing • 4.9 ★</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">$25/hr</div>
                </div>
              </div>
              <p className="text-sm text-gray-600">Quick leak fixes and maintenance. Available today.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
