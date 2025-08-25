import React from 'react';
import { Link } from 'react-router-dom';
import { useGameConfigs } from '../config/gameConfig';
import { Breadcrumb } from '../components/Breadcrumb';

export const GamesPage: React.FC = () => {
  const { gameConfigs, loading, error } = useGameConfigs();
  
  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Games', path: '/games' }
  ];

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb paths={paths} />
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-teal-800 mb-8">Our Games</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
                <div className="aspect-video bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-200 rounded w-20"></div>
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb paths={paths} />
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">
            <p className="text-lg font-semibold">Error loading games</p>
            <p className="text-sm">{error}</p>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-teal-800 mb-8">Our Games</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gameConfigs.map((game) => (
            <Link
              key={game.id}
              to={`/games/${game.id}`}
              className="group bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105"
            >
              <div className="aspect-video relative bg-gradient-to-br from-teal-500 to-teal-700 p-6">
                <img
                  src={game.logo}
                  alt={game.name}
                  className="absolute inset-0 w-full h-full object-contain p-8"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-teal-800 mb-2">{game.name}</h3>
                <p className="text-gray-600 mb-4">
                  Draws every {game.drawDays.join(' & ')} at {game.drawTime}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">Next Draw</div>
                  <div className="text-teal-600 font-semibold">Check Latest</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};