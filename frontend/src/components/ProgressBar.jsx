import React from 'react';
import { useLocation } from 'react-router-dom';

const ProgressBar = () => {
  const location = useLocation();
  
  const steps = [
    { path: '/tourist-info', label: 'Tourist Info' },
    { path: '/airport', label: 'Airport' },
    { path: '/city', label: 'City' },
    { path: '/hotel', label: 'Hotel' },
    { path: '/vehicle', label: 'Vehicle' },
    { path: '/arrival-time', label: 'Arrival' },
    { path: '/meals', label: 'Meals' },
    { path: '/summary', label: 'Summary' }
  ];

  const currentIndex = steps.findIndex(step => step.path === location.pathname);

  return (
    <div className="mb-12 mt-8">
      <div className="flex justify-between items-center">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center flex-1">
            <div className="flex flex-col items-center relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  index <= currentIndex
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {index + 1}
              </div>
              <span className="text-xs mt-2 text-center absolute top-12 whitespace-nowrap">
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 transition-all ${
                  index < currentIndex ? 'bg-green-600' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;