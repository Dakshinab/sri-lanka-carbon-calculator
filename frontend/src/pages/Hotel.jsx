import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { Hotel as HotelIcon, Star } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const Hotel = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormContext();
  const [selectedCategory, setSelectedCategory] = useState('');

  const hotels = {
    'Colombo': {
      '5-star': ['Shangri-La Colombo', 'Cinnamon Grand', 'Hilton Colombo'],
      '4-star': ['Marino Beach Colombo', 'Ramada Colombo', 'OZO Colombo'],
      '3-star': ['Galadari Hotel', 'City Hotel Colombo', 'Colombo City Hotel']
    },
    'Kandy': {
      '5-star': ['Cinnamon Citadel Kandy', 'Earl\'s Regency', 'Mahaweli Reach'],
      '4-star': ['Thilanka Hotel', 'Hotel Topaz', 'Hotel Suisse'],
      '3-star': ['Oak Ray Regency', 'Hotel Hilltop', 'Queens Hotel Kandy']
    },
    'Galle': {
      '5-star': ['Amangalla', 'Jetwing Lighthouse', 'Le Grand Galle'],
      '4-star': ['Tamarind Hill', 'Fort Bazaar', 'Galle Fort Hotel'],
      '3-star': ['Closenberg Hotel', 'Lady Hill Hotel', 'The Fort Printers']
    },
    'Nuwara Eliya': {
      '5-star': ['Jetwing St. Andrew\'s', 'Grand Hotel Nuwara Eliya', 'Araliya Green Hills'],
      '4-star': ['Heaven Seven', 'Galway Heights', 'The Hill Club'],
      '3-star': ['Windsor Hotel', 'Ceybank Rest', 'Blackpool Hotel']
    },
    'Ella': {
      '5-star': ['98 Acres Resort', 'Ella Jungle Resort', 'Zion View'],
      '4-star': ['Ella Mount Heaven', 'Oak Ray Ella Gap', 'Mountain Heavens'],
      '3-star': ['Ella Flower Garden', 'Dream Cafe Ella', 'Grand Ella Motel']
    },
    'Trincomalee': {
      '5-star': ['Jungle Beach', 'Trinco Blu', 'Anilana Nilaveli'],
      '4-star': ['Pigeon Island Beach Resort', 'Sea Zone Hotel', 'Amaranthe Bay'],
      '3-star': ['JKAB Resort', 'Welcombe Hotel', 'Chaaya Blu']
    }
  };

  const cityHotels = hotels[formData.city] || {};

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    updateFormData('hotelCategory', category);
    updateFormData('hotel', ''); // Reset hotel selection
  };

  const handleHotelSelect = (hotel) => {
    updateFormData('hotel', hotel);
  };

  return (
    <div>
      <ProgressBar />
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-green-800 mb-6 flex items-center">
          <HotelIcon className="mr-3" /> Select Hotel in {formData.city}
        </h2>

        {/* Category Selection */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Hotel Category</h3>
          <div className="grid grid-cols-3 gap-4">
            {['5-star', '4-star', '3-star'].map((category) => (
              <button
                key={category}
                onClick={() => handleCategorySelect(category)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedCategory === category
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-300 hover:border-green-400'
                }`}
              >
                <div className="flex items-center justify-center mb-2">
                  {[...Array(parseInt(category))].map((_, i) => (
                    <Star key={i} className="text-yellow-500" size={20} fill="currentColor" />
                  ))}
                </div>
                <div className="font-semibold">{category}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Hotel Selection */}
        {selectedCategory && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Select Hotel</h3>
            <div className="space-y-3">
              {cityHotels[selectedCategory]?.map((hotel) => (
                <button
                  key={hotel}
                  onClick={() => handleHotelSelect(hotel)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    formData.hotel === hotel
                      ? 'border-green-600 bg-green-50 shadow-md'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  <div className="font-semibold text-gray-800">{hotel}</div>
                  <div className="text-sm text-gray-600">{selectedCategory}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate('/city')}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/vehicle')}
            disabled={!formData.hotel}
            className={`px-6 py-3 rounded-lg font-semibold ${
              formData.hotel
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next: Select Vehicle
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hotel;
