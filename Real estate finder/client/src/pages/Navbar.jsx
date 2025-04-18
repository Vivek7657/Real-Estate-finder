import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-gray-900 to-blue-700 py-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-6">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center text-white text-2xl font-bold">
          <img src="/download.jpeg" alt="Real Estate Logo" className="h-12 w-auto mr-3 rounded-lg shadow-md" />
          Real Estate Point
        </Link>

        {/* Right: Buttons */}
        <div className="space-x-4">
          <Link to="/register">
            <button className="px-5 py-2 border-2 border-white text-white rounded-lg hover:bg-white hover:text-gray-800 transition-all font-medium shadow-md">
              Register
            </button>
          </Link>
          <Link to="/login">
            <button className="px-5 py-2 bg-white text-gray-800 rounded-lg shadow-md hover:bg-gray-300 transition-all font-medium">
              Login
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}