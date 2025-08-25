import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Search, TrendingUp, Shuffle, BarChart3, Clock } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  color: string;
}

const tools: Tool[] = [
  {
    id: 'number-checker',
    name: 'Number Checker',
    description: 'Check if your numbers have won in past draws',
    icon: <Search className="h-8 w-8" />,
    path: '/tools/number-checker',
    color: 'bg-blue-500'
  },
  {
    id: 'odds-calculator',
    name: 'Odds Calculator',
    description: 'Calculate your chances of winning for each game',
    icon: <Calculator className="h-8 w-8" />,
    path: '/tools/odds-calculator',
    color: 'bg-green-500'
  },
  {
    id: 'hot-cold-numbers',
    name: 'Hot & Cold Numbers',
    description: 'See which numbers are drawn most and least frequently',
    icon: <TrendingUp className="h-8 w-8" />,
    path: '/tools/hot-cold-numbers',
    color: 'bg-red-500'
  },
  {
    id: 'random-generator',
    name: 'Random Number Generator',
    description: 'Generate random numbers for your lottery tickets',
    icon: <Shuffle className="h-8 w-8" />,
    path: '/tools/random-generator',
    color: 'bg-purple-500'
  },
  {
    id: 'frequency-analysis',
    name: 'Frequency Analysis',
    description: 'Analyze number patterns and frequency charts',
    icon: <BarChart3 className="h-8 w-8" />,
    path: '/tools/frequency-analysis',
    color: 'bg-orange-500'
  },
  {
    id: 'draw-history',
    name: 'Draw History',
    description: 'Browse complete historical draw results',
    icon: <Clock className="h-8 w-8" />,
    path: '/tools/draw-history',
    color: 'bg-teal-500'
  }
];

export const ToolsPage: React.FC = () => {
  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-teal-800 mb-4">Lottery Tools</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Enhance your lottery experience with our comprehensive suite of analysis tools. 
            From checking past results to generating random numbers, we've got everything you need.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <Link
              key={tool.id}
              to={tool.path}
              className="group bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="p-8">
                <div className={`${tool.color} w-16 h-16 rounded-lg flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {tool.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-teal-600 transition-colors">
                  {tool.name}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {tool.description}
                </p>
                
                <div className="flex items-center text-teal-600 font-medium group-hover:text-teal-700">
                  <span>Try it now</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-teal-800 mb-4">Need Help?</h2>
          <p className="text-gray-600 mb-6">
            Our tools are designed to be intuitive, but if you need assistance, we're here to help.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};