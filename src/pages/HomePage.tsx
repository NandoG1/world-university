import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, Info } from 'lucide-react';
import CountryCard from '../components/CountryCard';
import type { Country } from '../types/Country';

const HomePage: React.FC = () => {
  const [popularCountries, setPopularCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPopularCountries = async () => {
      try {
        const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,flags,capital,population');
        const countries: Country[] = response.data;
        
        const popular = ['Indonesia', 'United States', 'China', 'Japan', 'Germany', 'France'];
        const filtered = countries.filter(country => 
          popular.includes(country.name.common)
        ).slice(0, 6);
        
        setPopularCountries(filtered);
      }
      catch (error) {
        console.error('Error fetching countries:', error);
      }
      finally {
        setLoading(false);
      }
    };

    fetchPopularCountries();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative bg-gradient-to-br from-blue-500/80 to-purple-600/80 text-white py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "linear-gradient(to bottom right, rgba(59, 130, 246, 0.8), rgba(147, 51, 234, 0.8)), url('/home.webp')"
        }}>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Jelajahi Dunia Bersama WorldUniversity
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-md">
            Platform terpercaya untuk mendapatkan informasi detail tentang berbagai negara di seluruh dunia
          </p>
          <Link to="/search" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105">
            <Search className="h-5 w-5" />
            <span>Mulai Pencarian</span>
          </Link>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Fitur Platform</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Search className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Pencarian Negara</h4>
              <p className="text-gray-600">Cari informasi negara berdasarkan nama dengan mudah dan cepat</p>
            </div>
            <div className="text-center">
              <Filter className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Filter Lanjutan</h4>
              <p className="text-gray-600">Filter negara berdasarkan benua, bahasa, dan status kemerdekaan</p>
            </div>
            <div className="text-center">
              <Info className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold mb-2">Informasi Detail</h4>
              <p className="text-gray-600">Dapatkan informasi lengkap tentang geografi, demografi, dan budaya</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Negara Populer</h3>
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularCountries.map((country) => (
                <CountryCard key={country.cca3} country={country} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
