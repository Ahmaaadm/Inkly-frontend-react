import React from 'react';

const History = () => {
  // Mock data - Replace with actual API call to fetch user's history
  const mockHistory = [
    { 
      id: 1, 
      before: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop', 
      after: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
      date: '2 days ago'
    },
    { 
      id: 2, 
      before: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop', 
      after: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      date: '5 days ago'
    },
    { 
      id: 3, 
      before: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop', 
      after: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
      date: '1 week ago'
    },
    { 
      id: 4, 
      before: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop', 
      after: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
      date: '2 weeks ago'
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Your History</h1>
      <p className="text-center text-gray-600 mb-12">View all your previously cartoonified images</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockHistory.map((item) => (
          <div 
            key={item.id} 
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="grid grid-cols-2 gap-2 p-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">Before</p>
                <img 
                  src={item.before} 
                  alt="Before" 
                  className="w-full h-40 object-cover rounded-lg" 
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">After</p>
                <img 
                  src={item.after} 
                  alt="After" 
                  className="w-full h-40 object-cover rounded-lg" 
                />
              </div>
            </div>
            <div className="p-4 bg-gray-50 flex justify-between items-center">
              <span className="text-sm text-gray-600">{item.date}</span>
              <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;