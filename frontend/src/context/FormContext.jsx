import React, { createContext, useContext, useState } from 'react';

const FormContext = createContext();

export const useFormContext = () => useContext(FormContext);

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    country: '',
    numberOfPeople: 1,
    airport: '',
    city: '',
    hotelCategory: '',
    hotel: '',
    vehicle: '',
    arrivalTime: '',
    meals: {
      breakfast: false,
      lunch: false,
      dinner: false
    }
  });

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <FormContext.Provider value={{ formData, updateFormData, setFormData }}>
      {children}
    </FormContext.Provider>
  );
};
