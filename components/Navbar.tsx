import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-primary">LocalConnect</Link>
        <nav className="space-x-6 hidden md:flex items-center">
          <Link href="#services" className="text-sm text-gray-600 hover:text-primary">Services</Link>
          <Link href="#find" className="text-sm text-gray-600 hover:text-primary">Find Talent</Link>
          <Link href="#pricing" className="text-sm text-gray-600 hover:text-primary">Pricing</Link>
          <Link href="#about" className="text-sm text-gray-600 hover:text-primary">About</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-gray-700">Login</Link>
          <Link href="/signup" className="bg-primary text-white px-4 py-2 rounded-2xl text-sm">Sign up</Link>
        </div>
      </div>
    </header>
  );
}
