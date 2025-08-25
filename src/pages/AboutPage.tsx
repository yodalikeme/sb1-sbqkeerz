import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Shield, Users, Target, Award, AlertTriangle } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const paths = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-teal-800 mb-4">About SA Lotto Results</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted source for comprehensive South African lottery information, results, and analysis tools.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8">
          <div className="flex items-start">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
              <p className="text-yellow-700">
                <strong>SA Lotto Results is an independent information service and is NOT affiliated with, endorsed by, or connected to the National Lottery of South Africa, Ithuba Holdings, or any official lottery operator.</strong> We provide lottery results and analysis for informational purposes only. For official results and to purchase tickets, please visit authorized lottery retailers or the official National Lottery website.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Our Mission */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-4">
              <Target className="h-8 w-8 text-teal-600 mr-3" />
              <h2 className="text-2xl font-bold text-teal-800">Our Mission</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To provide South African lottery enthusiasts with accurate, timely, and comprehensive lottery information. We strive to make lottery data accessible and understandable through innovative tools and clear presentation of results.
            </p>
          </div>

          {/* Our Values */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-4">
              <Shield className="h-8 w-8 text-teal-600 mr-3" />
              <h2 className="text-2xl font-bold text-teal-800">Our Values</h2>
            </div>
            <ul className="text-gray-600 space-y-2">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Accuracy:</strong> Providing reliable and verified lottery results</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Transparency:</strong> Clear information without hidden agendas</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Innovation:</strong> Developing useful tools for lottery analysis</span>
              </li>
            </ul>
          </div>
        </div>

        {/* What We Offer */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Award className="h-8 w-8 text-teal-600 mr-3" />
            <h2 className="text-2xl font-bold text-teal-800">What We Offer</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Comprehensive Results</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Latest draw results for all SA lottery games</li>
                <li>• Complete prize breakdown information</li>
                <li>• Historical draw data and archives</li>
                <li>• Real-time jackpot updates</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Analysis Tools</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Number frequency analysis</li>
                <li>• Hot and cold number tracking</li>
                <li>• Odds calculator for all games</li>
                <li>• Random number generator</li>
                <li>• Historical number checker</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Games We Cover */}
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-teal-800 mb-6 text-center">Games We Cover</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              'LOTTO',
              'LOTTO PLUS 1',
              'LOTTO PLUS 2',
              'POWERBALL',
              'POWERBALL PLUS',
              'DAILY LOTTO'
            ].map((game) => (
              <div key={game} className="bg-white rounded-lg p-4 text-center shadow-sm">
                <span className="font-semibold text-teal-700">{game}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Responsible Gaming */}
        <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8">
          <div className="flex items-start">
            <Shield className="h-6 w-6 text-red-600 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">Responsible Gaming</h3>
              <p className="text-red-700 mb-3">
                We promote responsible gaming and encourage players to play within their means. Lottery games should be played for entertainment purposes only.
              </p>
              <ul className="text-red-700 text-sm space-y-1">
                <li>• Set a budget and stick to it</li>
                <li>• Never chase losses</li>
                <li>• Seek help if gambling becomes a problem</li>
                <li>• Remember: the odds of winning are very low</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center mb-6">
            <Users className="h-8 w-8 text-teal-600 mr-3" />
            <h2 className="text-2xl font-bold text-teal-800">Our Team</h2>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            SA Lotto Results is maintained by a dedicated team of developers and lottery enthusiasts who are passionate about providing accurate information and useful tools to the South African lottery community.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We continuously work to improve our platform, add new features, and ensure that our data is as accurate and up-to-date as possible. Your feedback and suggestions help us make the service better for everyone.
          </p>
        </div>
      </div>
    </div>
  );
};