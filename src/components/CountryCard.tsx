import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users } from 'lucide-react';
import type { Country } from '../types/Country';

interface CountryCardProps {
  country: Country;
  showDetails?: boolean;
}

const CountryCard: React.FC<CountryCardProps> = ({ country, showDetails = true }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (showDetails) {
      navigate(`/country/${encodeURIComponent(country.name.common)}`);
    }
  };

  if (!country || !country.name) {
    return null;
  }

  return (
    <div 
      className={`bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 ${showDetails ? 'cursor-pointer' : ''}`}
      onClick={handleClick}>
      <img src={country.flags?.png || ''} alt={country.flags?.alt || `Flag of ${country.name.common}`} className="w-full h-32 object-cover"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }} />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2">{country.name.common}</h3>
        <p className="text-gray-600 text-sm mb-1">
          <MapPin className="inline h-4 w-4 mr-1" />
          {country.capital?.[0] || 'N/A'}
        </p>
        <p className="text-gray-600 text-sm">
          <Users className="inline h-4 w-4 mr-1" />
          {country.population ? country.population.toLocaleString() : 'N/A'}
        </p>
      </div>
    </div>
  );
};

export default CountryCard;
