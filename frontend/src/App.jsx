import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FormProvider } from './context/FormContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import TouristInfo from './pages/TouristInfo';
import Airport from './pages/Airport';
import City from './pages/City';
import Hotel from './pages/Hotel';
import Vehicle from './pages/Vehicle';
import ArrivalTime from './pages/ArrivalTime';
import Meals from './pages/Meals';
import Summary from './pages/Summary';

function App() {
  return (
    <FormProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tourist-info" element={<TouristInfo />} />
            <Route path="/airport" element={<Airport />} />
            <Route path="/city" element={<City />} />
            <Route path="/hotel" element={<Hotel />} />
            <Route path="/vehicle" element={<Vehicle />} />
            <Route path="/arrival-time" element={<ArrivalTime />} />
            <Route path="/meals" element={<Meals />} />
            <Route path="/summary" element={<Summary />} />
          </Routes>
        </Layout>
      </Router>
    </FormProvider>
  );
}

export default App;