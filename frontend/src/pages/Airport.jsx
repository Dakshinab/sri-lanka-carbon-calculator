import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { Plane } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const Airport = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormContext();

  const airports = [
    'Bandaranaike International Airport',
    'Rathmalana Airport',
    'Mattala Rajapaksa International Airport'
  ];

  return (
    <div>
      <ProgressBar />
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-green-800 mb-6 flex items-center">
          <Plane className="mr-3" /> Select Arrival Airport
        </h2>

        <div className="space-y-4">
          {airports.map((airport) => (
            <button
              key={airport}
              onClick={() => updateFormData('airport', airport)}
              className={`w-full p-6 text-left rounded-lg border-2 transition-all ${
                formData.airport === airport
                  ? 'border-green-600 bg-green-50 shadow-md'
                  : 'border-gray-300 hover:border-green-400'
              }`}
            >
              <div className="font-semibold text-lg text-gray-800">{airport}</div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate('/tourist-info')}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/city')}
            disabled={!formData.airport}
            className={`px-6 py-3 rounded-lg font-semibold ${
              formData.airport
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next: Select City
          </button>
        </div>
      </div>
    </div>
  );
};

export default Airport;