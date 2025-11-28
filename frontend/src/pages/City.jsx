import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { MapPin } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const City = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormContext();

  const cities = [
    'Colombo',
    'Kandy',
    'Galle',
    'Nuwara Eliya',
    'Ella',
    'Trincomalee'
  ];

  return (
    <div>
      <ProgressBar />
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-green-800 mb-6 flex items-center">
          <MapPin className="mr-3" /> Select Destination City
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => updateFormData('city', city)}
              className={`p-8 text-center rounded-lg border-2 transition-all ${
                formData.city === city
                  ? 'border-green-600 bg-green-50 shadow-md'
                  : 'border-gray-300 hover:border-green-400'
              }`}
            >
              <div className="font-semibold text-xl text-gray-800">{city}</div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate('/airport')}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/hotel')}
            disabled={!formData.city}
            className={`px-6 py-3 rounded-lg font-semibold ${
              formData.city
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next: Select Hotel
          </button>
        </div>
      </div>
    </div>
  );
};

export default City;