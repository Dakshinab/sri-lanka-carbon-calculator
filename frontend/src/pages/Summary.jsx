import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { CheckCircle, Download, Mail } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const Summary = () => {
  const navigate = useNavigate();
  const { formData } = useFormContext();

  const selectedMeals = Object.keys(formData.meals)
    .filter(meal => formData.meals[meal])
    .map(meal => meal.charAt(0).toUpperCase() + meal.slice(1));

  return (
    <div>
      <ProgressBar />
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-xl shadow-lg mb-6">
          <div className="text-center mb-8">
            <CheckCircle className="text-green-600 mx-auto mb-4" size={64} />
            <h2 className="text-3xl font-bold text-green-800 mb-2">Itinerary Complete!</h2>
            <p className="text-gray-600">Review the tourist's travel details below</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Tourist Information */}
            <div className="p-6 bg-green-50 rounded-lg border-2 border-green-100">
              <h3 className="font-bold text-lg text-green-800 mb-4">Tourist Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-semibold">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Age:</span>
                  <span className="font-semibold">{formData.age}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Country:</span>
                  <span className="font-semibold">{formData.country}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Group Size:</span>
                  <span className="font-semibold">{formData.numberOfPeople} people</span>
                </div>
              </div>
            </div>

            {/* Travel Details */}
            <div className="p-6 bg-green-50 rounded-lg border-2 border-green-100">
              <h3 className="font-bold text-lg text-green-800 mb-4">Travel Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Airport:</span>
                  <span className="font-semibold text-right">{formData.airport.split(' ')[0]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Destination:</span>
                  <span className="font-semibold">{formData.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Vehicle:</span>
                  <span className="font-semibold">{formData.vehicle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Arrival Time:</span>
                  <span className="font-semibold capitalize">{formData.arrivalTime}</span>
                </div>
              </div>
            </div>

            {/* Accommodation */}
            <div className="p-6 bg-green-50 rounded-lg border-2 border-green-100">
              <h3 className="font-bold text-lg text-green-800 mb-4">Accommodation</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Hotel:</span>
                  <span className="font-semibold text-right">{formData.hotel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-semibold">{formData.hotelCategory}</span>
                </div>
              </div>
            </div>

            {/* Meals */}
            <div className="p-6 bg-green-50 rounded-lg border-2 border-green-100">
              <h3 className="font-bold text-lg text-green-800 mb-4">Meals</h3>
              <div className="text-sm">
                {selectedMeals.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedMeals.map(meal => (
                      <span key={meal} className="px-3 py-1 bg-green-600 text-white rounded-full text-xs font-semibold">
                        {meal}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-gray-600">No meals selected</span>
                )}
              </div>
            </div>
          </div>

          {/* Estimated Carbon Footprint Placeholder */}
          <div className="mt-8 p-6 bg-gradient-to-r from-green-600 to-green-700 rounded-lg text-white">
            <h3 className="font-bold text-xl mb-2">Estimated Carbon Footprint</h3>
            <p className="text-3xl font-bold mb-2">Coming Soon</p>
            <p className="text-sm opacity-90">
              Carbon calculation will be implemented in the next phase using localized Sri Lankan emission factors
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex gap-4">
            <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700">
              <Download size={20} />
              Download PDF
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50">
              <Mail size={20} />
              Email Summary
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => navigate('/meals')}
            className="px-6 py-3 border-2 border-gray-300 bg-white rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
          >
            Start New Calculation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Summary;
