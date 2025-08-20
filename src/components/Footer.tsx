import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Home, Search, Filter, Info, MessageCircle, MapPin } from 'lucide-react';

const Footer: React.FC = () => {

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Globe className="h-8 w-8 text-blue-400" />
              <h3 className="text-2xl font-bold">WorldUniversity</h3>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Platform terpercaya untuk mendapatkan informasi detail tentang berbagai negara di seluruh dunia. 
              Mendukung pembelajaran dan penelitian dengan data yang akurat dan terkini.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Menu Utama</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2">
                  <Home className="h-4 w-4" />
                  <span>Beranda</span>
                </Link>
              </li>
              <li>
                <Link to="/search" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2">
                  <Search className="h-4 w-4" />
                  <span>Pencarian Negara</span>
                </Link>
              </li>
              <li>
                <Link to="/filter" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2">
                  <Filter className="h-4 w-4" />
                  <span>Filter Negara</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2">
                  <Info className="h-4 w-4" />
                  <span>Tentang Kami</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Kontak</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center space-x-2">
                <MessageCircle className="h-4 w-4" />
                <span>contact@worlduniversity.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+62 00 1234 5678</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2025 WorldUniversity - PT World University. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
