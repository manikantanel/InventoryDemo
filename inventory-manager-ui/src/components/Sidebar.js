import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-white border-r shadow-md fixed top-0 left-0 z-40 flex flex-col px-6 py-6">
  <h2 className="text-2xl font-bold text-indigo-600 mb-10 tracking-wide">📦 Inventory</h2>
  <nav className="space-y-3 text-gray-800">
    {[
      { path: '/', label: 'Dashboard', icon: '🏠' },
      { path: '/stock', label: 'Stock', icon: '📦' },
      { path: '/orders', label: 'Orders', icon: '📑' },
      { path: '/login', label: 'Login', icon: '🔐' },
    ].map(({ path, label, icon }) => (
      <NavLink
        to={path}
        className={({ isActive }) =>
          `block py-2 px-4 rounded-md text-sm font-medium transition ${
            isActive
              ? 'bg-indigo-100 text-indigo-700 font-semibold'
              : 'hover:bg-gray-100'
          }`
        }
        key={label}
      >
        {icon} {label}
      </NavLink>
    ))}
  </nav>
</aside>

  );
};

export default Sidebar;
