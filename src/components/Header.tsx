import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Globe, Filter, Info, Home } from 'lucide-react';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-lg backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 hover:scale-105 transition-transform">
            <Globe className="h-8 w-8" />
            <h1 className="text-2xl font-bold">WorldUniversity</h1>
          </Link>

          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="flex items-center space-x-1 hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-white/10">
              <Home className="h-4 w-4" />
              <span>Beranda</span>
            </Link>
            <Link to="/search" className="flex items-center space-x-1 hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-white/10">
              <Search className="h-4 w-4" />
              <span>Pencarian</span>
            </Link>
            <Link to="/filter" className="flex items-center space-x-1 hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-white/10">
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </Link>
            <Link to="/about" className="flex items-center space-x-1 hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-white/10">
              <Info className="h-4 w-4" />
              <span>Tentang</span>
            </Link>
          </nav>

          <button onClick={toggleMobileMenu} className="md:hidden p-2 rounded-md hover:bg-white/10 transition-colors" aria-label="Toggle mobile menu">
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        <nav className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          <div className="pt-4 pb-2 space-y-2">
            <Link 
              to="/" 
              className="flex items-center space-x-2 hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-white/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Home className="h-4 w-4" />
              <span>Beranda</span>
            </Link>
            <Link 
              to="/search" 
              className="flex items-center space-x-2 hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-white/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Search className="h-4 w-4" />
              <span>Pencarian</span>
            </Link>
            <Link 
              to="/filter" 
              className="flex items-center space-x-2 hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-white/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </Link>
            <Link 
              to="/about" 
              className="flex items-center space-x-2 hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-white/10"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Info className="h-4 w-4" />
              <span>Tentang</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
