import React, { useState } from 'react';
import { Upload, Sparkles } from 'lucide-react';

const UploadPage = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [cartoonImage, setCartoonImage] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setUploadedImage(e.target.result);
      reader.readAsDataURL(file);
      setCartoonImage(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setUploadedImage(e.target.result);
      reader.readAsDataURL(file);
      setCartoonImage(null);
    }
  };

  const handleCartoonize = () => {
    setIsProcessing(true);
    // Simulate API call - Replace this with actual backend call
    setTimeout(() => {
      setCartoonImage(uploadedImage);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Upload Your Image</h1>
      
      {!uploadedImage ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-4 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
            isDragging
              ? 'border-purple-600 bg-purple-50'
              : 'border-gray-300 hover:border-purple-400 bg-gray-50'
          }`}
        >
          <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold mb-2">Drag & Drop Your Image</h3>
          <p className="text-gray-600 mb-6">or click to browse</p>
          <label className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold cursor-pointer hover:shadow-lg transition-shadow">
            Choose File
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 font-semibold">
                Original Image
              </div>
              <div className="p-4">
                <img
                  src={uploadedImage}
                  alt="Original"
                  className="w-full h-80 object-contain rounded-lg"
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 font-semibold">
                Cartoon Result
              </div>
              <div className="p-4">
                {cartoonImage ? (
                  <img
                    src={cartoonImage}
                    alt="Cartoon"
                    className="w-full h-80 object-contain rounded-lg"
                  />
                ) : (
                  <div className="w-full h-80 bg-gray-100 rounded-lg flex items-center justify-center">
                    <p className="text-gray-400">Cartoon version will appear here</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={() => {
                setUploadedImage(null);
                setCartoonImage(null);
              }}
              className="px-6 py-3 border-2 border-gray-300 rounded-full font-semibold hover:border-gray-400 transition-colors"
            >
              Upload New Image
            </button>
            <button
              onClick={handleCartoonize}
              disabled={isProcessing || cartoonImage}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Cartoonize</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadPage;