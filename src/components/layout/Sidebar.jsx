import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, Home, Upload, Clock, Info, X } from 'lucide-react';

const SidebarLink = ({ to, icon, children, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        isActive
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span className="font-medium">{children}</span>
    </Link>
  );
};

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Overlay - only on mobile */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleSidebar}
      />
      
      {/* Sidebar - mobile only */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header with close button */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Camera className="w-6 h-6 text-purple-600" />
              <span className="font-bold text-lg">Inkly</span>
            </div>
            <button onClick={toggleSidebar} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Navigation links */}
        <nav className="p-6 space-y-2">
          <SidebarLink to="/" icon={<Home className="w-5 h-5" />} onClick={toggleSidebar}>
            Home
          </SidebarLink>
          <SidebarLink to="/upload" icon={<Upload className="w-5 h-5" />} onClick={toggleSidebar}>
            Upload
          </SidebarLink>
          <SidebarLink to="/history" icon={<Clock className="w-5 h-5" />} onClick={toggleSidebar}>
            History
          </SidebarLink>
          <SidebarLink to="/about" icon={<Info className="w-5 h-5" />} onClick={toggleSidebar}>
            About
          </SidebarLink>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;