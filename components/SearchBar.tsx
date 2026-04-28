import React from 'react';

export default function SearchBar() {
  return (
    <form className="bg-white p-3 rounded-2xl shadow-md flex gap-2 items-center">
      <input className="flex-1 p-3 outline-none" placeholder="What service are you looking for? e.g. plumber, tutor" />
      <input className="w-48 p-3 outline-none" placeholder="City or area" />
      <button className="bg-accent text-white px-4 py-2 rounded-2xl">Search</button>
    </form>
  );
}
