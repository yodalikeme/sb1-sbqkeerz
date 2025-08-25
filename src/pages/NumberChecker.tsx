import React, { useState } from 'react';
import { useGameConfigs, useGameConfig, getGameConfig } from '../config/gameConfig';
import { useDraws } from '../hooks/useSupabaseData';
import { Breadcrumb } from '../components/Breadcrumb';
import { GameNumberInput } from '../components/GameNumberInput';
import { drawToResult } from '../utils/supabaseAdapters';

export const NumberChecker: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState('');
  const [numbers, setNumbers] = useState<number[]>([]);
  const [bonusNumber, setBonusNumber] = useState<number | null>(null);
  const [results, setResults] = useState<{
    drawNumber: number;
    drawDate: string;
    matched: number;
    matchedBonus: boolean;
    prize: string;
  }[]>([]);

  const { gameConfigs, loading: configsLoading } = useGameConfigs();
  const { gameConfig: config, loading: configLoading } = useGameConfig(selectedGame);
  const { draws, loading: drawsLoading } = useDraws(selectedGame);
  
  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'Number Checker', path: '/tools/number-checker' }
  ];

  const gameResults = draws.map(drawToResult);
  const loading = configsLoading || configLoading || drawsLoading;

  const handleNumberChange = (index: number, value: number) => {
    const newNumbers = [...numbers];
    newNumbers[index] = value;
    setNumbers(newNumbers);
  };

  const handleGameChange = (gameId: string) => {
    const newConfig = getGameConfig(gameId);
    if (!newConfig) return;

    setSelectedGame(gameId);
    setNumbers(Array(newConfig.totalBalls).fill(0));
    setBonusNumber(null);
    setResults([]);
  };

  const handleCheck = () => {
    if (!selectedGame || !config || numbers.some(n => n === 0)) return;
    
    // For games with bonus balls, check if bonus number is required but not selected
    if (config.hasBonusBall && bonusNumber === null) return;

    const matchedResults = gameResults.map(draw => {
      const matchedNumbers = numbers.filter(n => draw.numbers.includes(n)).length;
      const matchedBonus = bonusNumber ? 
        (draw.bonusNumber === bonusNumber || draw.powerball === bonusNumber) : 
        false;

      const division = draw.divisions.find(d => {
        const matchNumbers = d.match.match(/\d+/);
        const requiredMatches = matchNumbers ? parseInt(matchNumbers[0]) : 0;
        
        if (config.hasBonusBall) {
          if (config.bonusBallName === 'Powerball') {
            return matchedNumbers === requiredMatches && 
                   (d.match.includes('Powerball') === matchedBonus);
          } else {
            return matchedNumbers === requiredMatches && 
                   (d.match.includes('Bonus') === matchedBonus);
          }
        } else {
          return matchedNumbers === requiredMatches;
        }
      });

      return {
        drawNumber: draw.drawNumber,
        drawDate: draw.drawDate,
        matched: matchedNumbers,
        matchedBonus,
        prize: division?.payout || 'No Win'
      };
    });

    setResults(matchedResults);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb paths={paths} />
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-teal-800 mb-6">Number Checker</h1>
          <div className="bg-white rounded-lg shadow-lg p-6 animate-pulse">
            <div className="h-12 bg-gray-200 rounded mb-6"></div>
            <div className="h-32 bg-gray-200 rounded mb-6"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-teal-800 mb-6">Number Checker</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Game
            </label>
            <select
              value={selectedGame}
              onChange={(e) => handleGameChange(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
            >
              <option value="">Select a game</option>
              {gameConfigs.map(game => (
                <option key={game.id} value={game.id}>
                  {game.name}
                </option>
              ))}
            </select>
          </div>

          {config && (
            <>
              <GameNumberInput
                config={config}
                numbers={numbers}
                bonusNumber={bonusNumber}
                onNumberChange={handleNumberChange}
                onBonusChange={setBonusNumber}
              />

              <button
                onClick={handleCheck}
                disabled={
                  !selectedGame || 
                  !config || 
                  numbers.some(n => n === 0) || 
                  (config.hasBonusBall && bonusNumber === null)
                }
                className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Check Numbers
              </button>
            </>
          )}
        </div>

        {results.length > 0 && config && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-teal-800 mb-4">Results</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Draw</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matched Numbers</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      {config.bonusBallName || 'Bonus'}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prize</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {results.map((result) => (
                    <tr key={result.drawNumber} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {result.drawNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(result.drawDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.matched}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.matchedBonus ? 'Yes' : 'No'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-teal-600">
                        {result.prize}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};