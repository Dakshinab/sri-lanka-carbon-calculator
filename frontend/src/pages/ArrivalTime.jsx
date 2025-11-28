import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { Clock } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const ArrivalTime = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormContext();

  const arrivalTimes = [
    { value: 'dawn', label: 'Dawn', time: '4AM - 6AM', icon: '🌅' },
    { value: 'morning', label: 'Morning', time: '6AM - 12PM', icon: '🌄' },
    { value: 'afternoon', label: 'Afternoon', time: '12PM - 5PM', icon: '☀️' },
    { value: 'evening', label: 'Evening', time: '5PM - 8PM', icon: '🌆' },
    { value: 'night', label: 'Night', time: '8PM - 12AM', icon: '🌙' }
  ];

  return (
    <div>
      <ProgressBar />
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-green-800 mb-6 flex items-center">
          <Clock className="mr-3" /> Select Arrival Time at Hotel
        </h2>

        <div className="space-y-4">
          {arrivalTimes.map((time) => (
            <button
              key={time.value}
              onClick={() => updateFormData('arrivalTime', time.value)}
              className={`w-full p-6 text-left rounded-lg border-2 transition-all ${
                formData.arrivalTime === time.value
                  ? 'border-green-600 bg-green-50 shadow-md'
                  : 'border-gray-300 hover:border-green-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-lg text-gray-800">
                    {time.icon} {time.label}
                  </div>
                  <div className="text-sm text-gray-600">{time.time}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate('/vehicle')}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/meals')}
            disabled={!formData.arrivalTime}
            className={`px-6 py-3 rounded-lg font-semibold ${
              formData.arrivalTime
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next: Select Meals
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArrivalTime;
