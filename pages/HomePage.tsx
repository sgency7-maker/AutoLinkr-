
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const HomePage: React.FC = () => {
  return (
    <div className="text-center">
      <div className="py-20">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900">
          Find Your Perfect <span className="text-green-600">AI Automation</span> Partner
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
          AutoLinkr is the premier marketplace connecting innovative businesses with expert AI automation agencies. Turn your complex processes into streamlined, intelligent workflows.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <Link to="/gigs">
            <Button>Browse Services</Button>
          </Link>
          <Link to="/signup">
            <Button variant="secondary">Become an Agency</Button>
          </Link>
        </div>
      </div>
      
      <div className="py-16 bg-white rounded-lg shadow">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
              <span className="text-2xl font-bold">1</span>
            </div>
            <h3 className="mt-5 text-lg font-medium text-gray-900">Post a Need</h3>
            <p className="mt-2 text-base text-gray-500">
              Business owners describe their automation challenge and budget.
            </p>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
              <span className="text-2xl font-bold">2</span>
            </div>
            <h3 className="mt-5 text-lg font-medium text-gray-900">Find an Agency</h3>
            <p className="mt-2 text-base text-gray-500">
              Browse gigs from top-tier AI agencies or wait for proposals.
            </p>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
              <span className="text-2xl font-bold">3</span>
            </div>
            <h3 className="mt-5 text-lg font-medium text-gray-900">Get it Done</h3>
            <p className="mt-2 text-base text-gray-500">
              Collaborate, manage, and pay securely through our platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
