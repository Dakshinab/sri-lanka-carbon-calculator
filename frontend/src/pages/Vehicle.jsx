import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { Car } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const Vehicle = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormContext();

  const vehicles = [
    { name: 'Tuk Tuk', capacity: 3 },
    { name: 'Toyota Axio', capacity: 4 },
    { name: 'Toyota Prius', capacity: 4 },
    { name: 'Toyota KDH Van', capacity: 14 },
    { name: 'Coaster Bus', capacity: 30 },
    { name: 'Luxury Coach', capacity: 45 }
  ];

  const canSelectVehicle = (capacity) => {
    return formData.numberOfPeople <= capacity;
  };

  return (
    <div>
      <ProgressBar />
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-green-800 mb-6 flex items-center">
          <Car className="mr-3" /> Select Vehicle
        </h2>

        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            Number of people: <strong>{formData.numberOfPeople}</strong>
            {formData.numberOfPeople > 3 && (
              <span className="ml-2 text-red-600">(Some vehicles may not be available)</span>
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {vehicles.map((vehicle) => {
            const available = canSelectVehicle(vehicle.capacity);
            return (
              <button
                key={vehicle.name}
                onClick={() => available && updateFormData('vehicle', vehicle.name)}
                disabled={!available}
                className={`p-6 rounded-lg border-2 transition-all ${
                  formData.vehicle === vehicle.name
                    ? 'border-green-600 bg-green-50 shadow-md'
                    : available
                    ? 'border-gray-300 hover:border-green-400'
                    : 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                }`}
              >
                <div className="font-semibold text-lg text-gray-800">{vehicle.name}</div>
                <div className="text-sm text-gray-600 mt-2">
                  Capacity: {vehicle.capacity} people
                </div>
                {!available && (
                  <div className="text-xs text-red-600 mt-2">
                    Not enough capacity
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate('/hotel')}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/arrival-time')}
            disabled={!formData.vehicle}
            className={`px-6 py-3 rounded-lg font-semibold ${
              formData.vehicle
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next: Arrival Time
          </button>
        </div>
      </div>
    </div>
  );
};

export default Vehicle;