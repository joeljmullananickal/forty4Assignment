import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-lg border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-xl font-bold text-primary-600 hover:text-primary-700 transition-colors"
            >
              User Management
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/') 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-100'
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/users/new"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/users/new') 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-100'
                }`}
              >
                Add User
              </Link>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="text-sm text-gray-500">
              Full-Stack Dashboard
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
