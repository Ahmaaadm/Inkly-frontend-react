import React from 'react';
import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Camera className="w-6 h-6 text-purple-600" />
              <span className="font-bold text-lg">Inkly</span>
            </div>
            <p className="text-gray-600 text-sm">
              Transform your photos into stunning cartoon artwork using AI technology.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link to="/" className="block text-gray-600 hover:text-purple-600 transition-colors">
                Home
              </Link>
              <Link to="/upload" className="block text-gray-600 hover:text-purple-600 transition-colors">
                Upload
              </Link>
              <Link to="/about" className="block text-gray-600 hover:text-purple-600 transition-colors">
                About
              </Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <p className="text-gray-600 text-sm">
              Questions? Reach out to us at<br />
              <a href="mailto:hello@Inkly.com" className="text-purple-600 hover:underline">
                hello@Inkly.com
              </a>
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-gray-600 text-sm">
          © 2025 Inkly. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;