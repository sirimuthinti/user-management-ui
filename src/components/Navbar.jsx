import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="text-xl font-bold">LOGO</div>
      <div className="flex space-x-4">
        <button className="text-gray-600 hover:text-gray-800">🔔</button>
        <Link to="/profile">
          <button className="text-gray-600 hover:text-gray-800">👤</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
