import React from 'react';

const StepCard = ({ number, title, description, icon }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white text-2xl font-bold mb-6 mx-auto">
        {number}
      </div>
      <div className="flex justify-center mb-4 text-purple-600">{icon}</div>
      <h3 className="text-xl font-semibold text-center mb-3">{title}</h3>
      <p className="text-gray-600 text-center">{description}</p>
    </div>
  );
};

export default StepCard;