import React from 'react';

const Navbar = () => {
  return (
    <header className="ml-64 h-16 bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-6 fixed top-0 right-0 left-64 z-30">
      <h1 className="text-base md:text-lg font-medium text-gray-700 tracking-wide">Welcome, Admin 👋</h1>
      <button className="text-sm text-red-600 hover:text-red-800 font-medium">Logout</button>
    </header>
  );
};


export default Navbar;
