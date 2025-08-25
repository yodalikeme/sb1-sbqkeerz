import React from 'react';
import { useLottoGames } from '../data/lottoGames';
import { LottoGameCard } from './LottoGameCard';

export const LottoGamesGrid: React.FC = () => {
  const { lottoGames, loading, error } = useLottoGames();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg p-6 animate-pulse">
            <div className="h-12 bg-gray-200 rounded mb-4"></div>
            <div className="flex gap-2 mb-4 justify-center">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-10 h-10 bg-gray-200 rounded-full"></div>
              ))}
            </div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">
          <p className="text-lg font-semibold">Error loading lottery results</p>
          <p className="text-sm">{error}</p>
        </div>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {lottoGames.map(game => (
        <LottoGameCard key={game.id} game={game} />
      ))}
    </div>
  );
};