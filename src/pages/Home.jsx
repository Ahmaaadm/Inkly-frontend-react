import React from 'react';
import { Link } from 'react-router-dom';
import { Upload, Sparkles, ImageIcon } from 'lucide-react';
import StepCard from '../components/common/StepCard';

const Home = () => {
  return (
    <div className="min-h-screen">
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md mb-8">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-gray-700">Powered by AI</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Turn Your Photos Into
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {' '}Amazing Cartoons
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Transform your ordinary photos into stunning cartoon-style artwork in seconds using our advanced AI technology.
            </p>
            <Link
              to="/upload"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span>Get Started</span>
              <Upload className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StepCard
            number="1"
            title="Upload Your Photo"
            description="Select any photo from your device or drag and drop it into our upload area."
            icon={<Upload className="w-8 h-8" />}
          />
          <StepCard
            number="2"
            title="AI Processing"
            description="Our advanced AI model analyzes and transforms your image into cartoon style."
            icon={<Sparkles className="w-8 h-8" />}
          />
          <StepCard
            number="3"
            title="Download Result"
            description="Get your cartoonified image instantly and share it with friends and family."
            icon={<ImageIcon className="w-8 h-8" />}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;