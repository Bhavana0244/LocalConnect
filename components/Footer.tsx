import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-20 py-12 border-t bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} LocalConnect — Built with care.</div>
    </footer>
  );
}
