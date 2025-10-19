import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingCart, X, User } from 'lucide-react';
import { Button } from './ui/button';

const Header = ({ cartCount = 0, onSearch, isAuthenticated, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      navigate(`/all-products?search=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Menu */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 hover:text-gray-600 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/all-products?category=women"
                className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
              >
                Women
              </Link>
              <Link
                to="/all-products?category=men"
                className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
              >
                Men
              </Link>
            </nav>
          </div>

          {/* Center: Logo */}
          <Link to="/" className="absolute left-1/2 transform -translate-x-1/2">
            <h1 className="text-2xl font-serif tracking-wider">FASTIVO</h1>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-gray-900 hover:text-gray-600 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            
            {isAuthenticated ? (
              <Link
                to="/account"
                className="text-gray-900 hover:text-gray-600 transition-colors"
                aria-label="Account"
              >
                <User size={20} />
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-gray-900 hover:text-gray-600 transition-colors text-sm font-medium"
              >
                Login
              </Link>
            )}
            
            <Link
              to="/cart"
              className="relative text-gray-900 hover:text-gray-600 transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <nav className="px-4 py-4 space-y-3">
            <Link
              to="/all-products?category=women"
              className="block text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Women
            </Link>
            <Link
              to="/all-products?category=men"
              className="block text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Men
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/account"
                  className="block text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Account
                </Link>
                <button
                  onClick={() => {
                    onLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      )}

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="border-t border-gray-100 bg-white">
          <form onSubmit={handleSearch} className="px-4 py-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                autoFocus
              />
              <Button type="submit" className="bg-black text-white hover:bg-gray-800">
                Search
              </Button>
            </div>
          </form>
        </div>
      )}
    </header>
  );
};

export default Header;
