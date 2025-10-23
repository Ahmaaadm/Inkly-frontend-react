import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">About Inkly</h1>
      
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-700 mb-4">
          Inkly is designed to make professional-quality cartoon-style image transformation accessible to everyone. 
          Using cutting-edge artificial intelligence and deep learning technology, we transform your ordinary photos 
          into stunning cartoon artwork in seconds.
        </p>
        <p className="text-gray-700">
          Whether you want to create unique profile pictures, fun social media content, or simply explore creative 
          possibilities with your photos, Inkly makes it easy and enjoyable.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
        <p className="text-gray-700 mb-4">
          Our AI model is based on advanced neural network architectures trained on thousands of cartoon-style images. 
          When you upload a photo, the model analyzes various features including:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
          <li>Facial features and expressions</li>
          <li>Color gradients and lighting</li>
          <li>Edge detection and line simplification</li>
          <li>Texture and style patterns</li>
        </ul>
        <p className="text-gray-700">
          The model then applies cartoon-style transformations while preserving the essential characteristics 
          and identity of the original subject.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold mb-4">Technology Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Frontend</h3>
            <p className="text-sm text-gray-700">React, Tailwind CSS, React Router</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">AI Model</h3>
            <p className="text-sm text-gray-700">Deep Learning, Computer Vision</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;