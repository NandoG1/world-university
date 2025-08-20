import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CountryCard from '../components/CountryCard';
import type { Country } from '../types/Country';

const FilterPage: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [independentOnly, setIndependentOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
  const commonLanguages = ['English', 'Spanish', 'French', 'Arabic', 'Chinese', 'Portuguese', 'Russian'];

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,flags,capital,population,cca3,region,languages,independent');
        setCountries(response.data);
        setFilteredCountries(response.data);
      }
      catch (error) {
        console.error('Error fetching countries:', error);
      }
      finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    let filtered = [...countries];

    if (selectedRegion) {
      filtered = filtered.filter(country => country.region === selectedRegion);
    }

    if (selectedLanguage) {
      filtered = filtered.filter(country => 
        country.languages && Object.values(country.languages).includes(selectedLanguage)
      );
    }

    if (independentOnly) {
      filtered = filtered.filter(country => country.independent === true);
    }

    setFilteredCountries(filtered);
  }, [selectedRegion, selectedLanguage, independentOnly, countries]);

  const clearFilters = () => {
    setSelectedRegion('');
    setSelectedLanguage('');
    setIndependentOnly(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Filter Negara</h2>
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Benua</label>
              <select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500">
                <option value="">Semua Benua</option>
                {regions.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bahasa</label>
              <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500">
                <option value="">Semua Bahasa</option>
                {commonLanguages.map(language => (
                  <option key={language} value={language}>{language}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <label className="flex items-center">
                <input type="checkbox" checked={independentOnly} onChange={(e) => setIndependentOnly(e.target.checked)} className="mr-2" />
                <span className="text-sm font-medium text-gray-700">Hanya Negara Merdeka</span>
              </label>
            </div>

            <div className="flex items-end">
              <button onClick={clearFilters} className="w-full bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors">
                Hapus Filter
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div>
            <p className="text-center mb-6 text-gray-600">
              Ditemukan {filteredCountries.length} negara
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCountries.map((country, index) => (
                <CountryCard key={country.cca3 || country.name?.common || index} country={country} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPage;
