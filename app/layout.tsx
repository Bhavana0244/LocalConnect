import './globals.css';
import React from 'react';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'LocalConnect - Find Local Freelancers',
  description: 'Connect with nearby freelancers and small businesses.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="max-w-7xl mx-auto px-6">{children}</main>
      </body>
    </html>
  );
}
