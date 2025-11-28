import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { Users } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const TouristInfo = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormContext();

  const canProceed = formData.name && formData.age && formData.country && formData.numberOfPeople;

  return (
    <div>
      <ProgressBar />
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-green-800 mb-6 flex items-center">
          <Users className="mr-3" /> Tourist Information
        </h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateFormData('name', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-600 focus:outline-none"
              placeholder="Enter tourist's full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Age *</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => updateFormData('age', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-600 focus:outline-none"
              placeholder="Enter age"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Country *</label>
            <input
              type="text"
              value={formData.country}
              onChange={(e) => updateFormData('country', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-600 focus:outline-none"
              placeholder="Enter country of origin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Number of People *</label>
            <input
              type="number"
              min="1"
              value={formData.numberOfPeople}
              onChange={(e) => updateFormData('numberOfPeople', parseInt(e.target.value))}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back to Home
          </button>
          <button
            onClick={() => navigate('/airport')}
            disabled={!canProceed}
            className={`px-6 py-3 rounded-lg font-semibold ${
              canProceed
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next: Select Airport
          </button>
        </div>
      </div>
    </div>
  );
};

export default TouristInfo;