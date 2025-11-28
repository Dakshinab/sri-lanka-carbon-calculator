import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { Utensils } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const Meals = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormContext();

  const getMealRecommendations = () => {
    switch (formData.arrivalTime) {
      case 'dawn':
        return ['breakfast', 'lunch', 'dinner'];
      case 'morning':
        return ['lunch', 'dinner'];
      case 'afternoon':
        return ['dinner'];
      case 'evening':
        return ['dinner'];
      case 'night':
        return [];
      default:
        return [];
    }
  };

  const recommendations = getMealRecommendations();

  const toggleMeal = (meal) => {
    updateFormData('meals', {
      ...formData.meals,
      [meal]: !formData.meals[meal]
    });
  };

  const mealOptions = [
    { value: 'breakfast', label: 'Breakfast', icon: '🥐' },
    { value: 'lunch', label: 'Lunch', icon: '🍱' },
    { value: 'dinner', label: 'Dinner', icon: '🍽️' }
  ];

  return (
    <div>
      <ProgressBar />
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-green-800 mb-6 flex items-center">
          <Utensils className="mr-3" /> Select Meals at Hotel
        </h2>

        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            Based on your <strong>{formData.arrivalTime}</strong> arrival time, we recommend:
            {recommendations.length > 0 ? (
              <strong> {recommendations.join(', ')}</strong>
            ) : (
              <strong> No meals (late arrival)</strong>
            )}
          </p>
        </div>

        <div className="space-y-4">
          {mealOptions.map((meal) => (
            <button
              key={meal.value}
              onClick={() => toggleMeal(meal.value)}
              className={`w-full p-6 text-left rounded-lg border-2 transition-all ${
                formData.meals[meal.value]
                  ? 'border-green-600 bg-green-50 shadow-md'
                  : 'border-gray-300 hover:border-green-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-3xl mr-4">{meal.icon}</span>
                  <div>
                    <div className="font-semibold text-lg text-gray-800">{meal.label}</div>
                    {recommendations.includes(meal.value) && (
                      <div className="text-sm text-green-600">Recommended</div>
                    )}
                  </div>
                </div>
                <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                  formData.meals[meal.value]
                    ? 'border-green-600 bg-green-600'
                    : 'border-gray-300'
                }`}>
                  {formData.meals[meal.value] && (
                    <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => navigate('/arrival-time')}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
          <button
            onClick={() => navigate('/summary')}
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
          >
            View Summary
          </button>
        </div>
      </div>
    </div>
  );
};

export default Meals;