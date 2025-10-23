import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, Menu } from 'lucide-react';

const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
        isActive
          ? 'text-purple-600 bg-purple-50'
          : 'text-gray-700 hover:text-purple-600 hover:bg-gray-50'
      }`}
    >
      {children}
    </Link>
  );
};

const Navbar = ({ toggleSidebar }) => {
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            {/* Hamburger menu - only visible on mobile/tablet */}
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            <Camera className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Inkly
            </span>
          </div>
          
          {/* Desktop navigation - always visible on medium screens and up */}
          <div className="hidden md:flex space-x-8">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/upload">Upload</NavLink>
            <NavLink to="/history">History</NavLink>
            <NavLink to="/about">About</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;