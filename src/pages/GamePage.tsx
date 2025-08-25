import React from 'react';
import { useParams } from 'react-router-dom';
import { useGameConfig } from '../config/gameConfig';
import { useDraws } from '../hooks/useSupabaseData';
import { LottoGameCard } from '../components/LottoGameCard';
import { PrizeBreakdown } from '../components/PrizeBreakdown';
import { useLottoGames } from '../data/lottoGames';
import { Breadcrumb } from '../components/Breadcrumb';
import { drawToResult } from '../utils/supabaseAdapters';

export const GamePage: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const { lottoGames, loading: gamesLoading } = useLottoGames();
  const { gameConfig: config, loading: configLoading } = useGameConfig(gameId || '');
  const { draws, loading: drawsLoading } = useDraws(gameId, 10);
  
  const game = lottoGames.find(g => g.id === gameId);
  const results = draws.map(drawToResult);
  const loading = gamesLoading || configLoading || drawsLoading;

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 rounded mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="h-64 bg-gray-200 rounded"></div>
            <div className="lg:col-span-2 space-y-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!game || !config) {
    return <div>Game not found</div>;
  }

  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Games', path: '/games' },
    { name: config.name, path: `/games/${gameId}` }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-teal-800 mb-2">{config.name}</h1>
        <p className="text-gray-600">
          Draws every {config.drawDays.join(' & ')} at {config.drawTime}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <LottoGameCard game={game} showCountdown={false} />
        </div>
        
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-teal-800 mb-6">Last 10 Draws</h2>
          <div className="space-y-8">
            {results.map((result) => (
              <div key={result.drawNumber} className="space-y-6">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-bold text-teal-800 mb-4">
                    Draw #{result.drawNumber} - {new Date(result.drawDate).toLocaleDateString()}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {result.numbers.map((number, index) => (
                      <div
                        key={index}
                        className={`w-12 h-12 ${config.numberColor} text-white rounded-full flex items-center justify-center text-lg font-bold`}
                      >
                        {number}
                      </div>
                    ))}
                    {(result.bonusNumber || result.powerball) && (
                      <div
                        className={`w-12 h-12 ${config.bonusColor} text-white rounded-full flex items-center justify-center text-lg font-bold`}
                      >
                        {result.bonusNumber || result.powerball}
                      </div>
                    )}
                  </div>
                </div>
                
                <PrizeBreakdown
                  divisions={result.divisions}
                  totalPrize={result.totalPrize}
                />
              </div>
            ))}
            
            {results.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No draw results available for this game.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};