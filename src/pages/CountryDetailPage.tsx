import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Users, Calendar, DollarSign, MessageCircle, Globe } from 'lucide-react';
import type { Country } from '../types/Country';

const CountryDetailPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCountry = async () => {
      if (!name) return;
      
      try {
        const response = await axios.get(`https://restcountries.com/v3.1/name/${name}`);
        setCountry(response.data[0]);
      }
      catch (error) {
        console.error('Error fetching country:', error);
        setError('Negara tidak ditemukan');
      }
      finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [name]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p>{error || 'Negara tidak ditemukan'}</p>
          <Link to="/search" className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Kembali ke Pencarian
          </Link>
        </div>
      </div>
    );
  }

  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
  const currencies = country.currencies ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(', ') : 'N/A';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img src={country.flags.svg} className="w-full h-64 md:h-full object-cover" />
              </div>
              <div className="md:w-2/3 p-8">
                <h1 className="text-3xl font-bold mb-2">{country.name.common}</h1>
                <p className="text-gray-600 text-lg mb-4">{country.name.official}</p>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>{country.capital?.[0] || 'N/A'}</span>
                </div>
                <p className="text-gray-600">{country.region} {country.subregion && `- ${country.subregion}`}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Informasi Umum</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-semibold">Populasi</p>
                    <p className="text-gray-600">{country.population.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Globe className="h-5 w-5 text-green-600 mr-3" />
                  <div>
                    <p className="font-semibold">Luas Wilayah</p>
                    <p className="text-gray-600">{country.area.toLocaleString()} km²</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-purple-600 mr-3" />
                  <div>
                    <p className="font-semibold">Status Kemerdekaan</p>
                    <p className="text-gray-600">{country.independent ? 'Merdeka' : 'Tidak Merdeka'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Budaya & Ekonomi</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <MessageCircle className="h-5 w-5 text-orange-600 mr-3 mt-1" />
                  <div>
                    <p className="font-semibold">Bahasa</p>
                    <p className="text-gray-600">{languages}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <DollarSign className="h-5 w-5 text-red-600 mr-3 mt-1" />
                  <div>
                    <p className="font-semibold">Mata Uang</p>
                    <p className="text-gray-600">{currencies}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mt-8">
            <h3 className="text-xl font-bold mb-4">Peta Lokasi</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={country.maps.googleMaps} target="_blank" rel="noopener noreferrer" className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg text-center hover:bg-blue-700 transition-colors">
                Lihat di Google Maps
              </a>
              <a href={country.maps.openStreetMaps} target="_blank" rel="noopener noreferrer" className="flex-1 bg-green-600 text-white px-4 py-3 rounded-lg text-center hover:bg-green-700 transition-colors">
                Lihat di OpenStreetMap
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetailPage;
