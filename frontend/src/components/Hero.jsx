import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingDown, Globe, TreePine, ArrowRight, Leaf } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section with Gradient Background */}
      <div className="relative bg-gradient-to-br from-green-600 via-green-500 to-emerald-600 text-white py-20 px-4 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Leaf size={20} />
              <span className="text-sm font-semibold">Sustainable Tourism Initiative</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
              Travel Sustainably
              <br />
              <span className="text-green-100">in Sri Lanka</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-green-50 max-w-3xl mx-auto mb-8 leading-relaxed">
              Calculate your carbon footprint with our context-aware calculator designed 
              specifically for tourism in Sri Lanka. Make informed, eco-friendly travel decisions.
            </p>

            {/* CTA Button */}
            <button
              onClick={() => navigate('/tourist-info')}
              className="group inline-flex items-center gap-3 bg-white text-green-600 px-10 py-5 rounded-full text-xl font-bold hover:bg-green-50 transition-all shadow-2xl hover:shadow-3xl hover:scale-105 transform"
            >
              Start Carbon Calculation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
            </button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-green-100 text-sm">Localized Data</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">8</div>
                <div className="text-green-100 text-sm">Easy Steps</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">3min</div>
                <div className="text-green-100 text-sm">Quick Process</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Our Calculator?</h2>
          <p className="text-lg text-gray-600">Sri Lanka's first context-aware carbon footprint calculator for tourism</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="group bg-white p-8 rounded-2xl shadow-lg border-2 border-green-100 hover:border-green-500 transition-all hover:shadow-2xl hover:-translate-y-2 transform">
            <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
              <TrendingDown className="text-green-600 group-hover:text-white transition-colors" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Reduce Emissions</h3>
            <p className="text-gray-600 leading-relaxed">
              Get personalized recommendations to minimize your environmental impact during your Sri Lankan adventure
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group bg-white p-8 rounded-2xl shadow-lg border-2 border-green-100 hover:border-green-500 transition-all hover:shadow-2xl hover:-translate-y-2 transform">
            <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
              <Globe className="text-green-600 group-hover:text-white transition-colors" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Localized Data</h3>
            <p className="text-gray-600 leading-relaxed">
              Uses Sri Lanka-specific emission factors from SLTDA for the most accurate carbon calculations available
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group bg-white p-8 rounded-2xl shadow-lg border-2 border-green-100 hover:border-green-500 transition-all hover:shadow-2xl hover:-translate-y-2 transform">
            <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
              <TreePine className="text-green-600 group-hover:text-white transition-colors" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Support Ecotourism</h3>
            <p className="text-gray-600 leading-relaxed">
              Help Sri Lanka achieve its sustainable tourism goals and preserve the island's natural beauty for future generations
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-20 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-12">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h4 className="font-semibold text-gray-800 mb-2">Enter Details</h4>
              <p className="text-sm text-gray-600">Tourist information</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h4 className="font-semibold text-gray-800 mb-2">Plan Journey</h4>
              <p className="text-sm text-gray-600">Airport, city & hotel</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h4 className="font-semibold text-gray-800 mb-2">Select Transport</h4>
              <p className="text-sm text-gray-600">Vehicle & timing</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h4 className="font-semibold text-gray-800 mb-2">Get Results</h4>
              <p className="text-sm text-gray-600">Carbon footprint report</p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16">
          <button
            onClick={() => navigate('/tourist-info')}
            className="inline-flex items-center gap-3 bg-green-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-green-700 transition-all shadow-xl hover:shadow-2xl hover:scale-105 transform"
          >
            Begin Your Sustainable Journey
            <ArrowRight size={24} />
          </button>
          <p className="text-gray-500 mt-4 text-sm">Takes only 3 minutes • No registration required</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;