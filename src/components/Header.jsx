import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart, Heart, Home, Package, Menu, X } from 'lucide-react';

const Header = () => {
  const wishlistItems = useSelector((state) => state.wishlist?.items || []);
  const wishlistCount = wishlistItems.length;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeLinkClass = "text-blue-600 border-b-2 border-blue-600";
  const normalLinkClass = "text-gray-700 hover:text-blue-600 transition-colors";

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Mini Market
            </h1>
            <p className="text-xs text-gray-500">Online Shopping</p>
          </div>
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation links */}
        <nav className={`w-full md:w-auto md:flex ${mobileMenuOpen ? 'block' : 'hidden'} mt-4 md:mt-0`}>
          <ul className="flex flex-col md:flex-row md:space-x-6">
            <li>
              <NavLink 
                to="/" 
                end
                className={({ isActive }) => 
                  `flex items-center space-x-1 py-2 md:py-0 ${isActive ? activeLinkClass : normalLinkClass}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <Home size={18} />
                <span>Home</span>
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/products"
                className={({ isActive }) => 
                  `flex items-center space-x-1 py-2 md:py-0 ${isActive ? activeLinkClass : normalLinkClass}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <Package size={18} />
                <span>Products</span>
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/wishlist"
                className={({ isActive }) => 
                  `flex items-center space-x-1 py-2 md:py-0 ${isActive ? activeLinkClass : normalLinkClass}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="relative">
                  <Heart size={18} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </div>
                <span>Wishlist</span>
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Search & Cart & User */}
        <div className="flex items-center space-x-4 mt-4 md:mt-0 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute left-3 top-2.5">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <button className="p-2 rounded-full hover:bg-gray-100 relative">
            <ShoppingCart size={22} />
            <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </button>

          <div className="hidden md:flex items-center space-x-2 cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-medium">U</span>
            </div>
            <span className="text-sm font-medium">User</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
