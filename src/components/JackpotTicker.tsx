import React from 'react';
import { useGameConfigs } from '../config/gameConfig';
import { useLottoGames } from '../data/lottoGames';

export const JackpotTicker: React.FC = () => {
  const { lottoGames, loading } = useLottoGames();

  if (loading) {
    return (
      <div className="bg-teal-700 text-white py-2 px-4">
        <div className="container mx-auto">
          <div className="flex items-center">
            <span className="font-bold mr-2">Loading jackpots...</span>
          </div>
        </div>
      </div>
    );
  }

  const tickerContent = lottoGames.map(game => (
    `${game.name}: ${game.estimatedJackpot} - Next Draw: ${new Date(game.nextDrawDate).toLocaleDateString()}`
  )).join(' | ');

  return (
    <div className="bg-teal-700 text-white py-2 px-4 overflow-hidden">
      <div className="container mx-auto relative">
        <div className="flex items-center">
          <span className="font-bold mr-2 shrink-0">Next Jackpots:</span>
          <div className="overflow-hidden flex-1">
            <div className="animate-ticker whitespace-nowrap">
              {`${tickerContent} | ${tickerContent}`} {/* Duplicate content for seamless loop */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};