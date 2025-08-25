import React, { useState } from 'react';
import { useGameConfigs, useGameConfig } from '../config/gameConfig';
import { Breadcrumb } from '../components/Breadcrumb';
import { Calculator } from 'lucide-react';

interface OddsResult {
  division: string;
  odds: string;
  description: string;
}

export const OddsCalculator: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState('');
  const [results, setResults] = useState<OddsResult[]>([]);
  
  const { gameConfigs, loading: configsLoading } = useGameConfigs();
  const { gameConfig: config, loading: configLoading } = useGameConfig(selectedGame);

  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'Odds Calculator', path: '/tools/odds-calculator' }
  ];

  const calculateCombinations = (n: number, r: number): number => {
    if (r > n) return 0;
    if (r === 0 || r === n) return 1;
    
    let result = 1;
    for (let i = 1; i <= r; i++) {
      result = result * (n - i + 1) / i;
    }
    return Math.round(result);
  };

  const calculateOdds = (gameId: string) => {
    if (!config || !config.ballRange) return;

    const { min, max } = config.ballRange;
    const totalNumbers = max - min + 1;
    const ballsToSelect = config.totalBalls;
    
    const oddsResults: OddsResult[] = [];

    if (gameId === 'powerball' || gameId === 'powerball-plus') {
      // Powerball odds calculation
      const mainCombinations = calculateCombinations(50, 5);
      const powerballNumbers = 20;
      
      oddsResults.push(
        { division: 'Match 5 + Powerball', odds: `1 in ${(mainCombinations * powerballNumbers).toLocaleString()}`, description: 'Jackpot' },
        { division: 'Match 5', odds: `1 in ${mainCombinations.toLocaleString()}`, description: '5 main numbers' },
        { division: 'Match 4 + Powerball', odds: `1 in ${(calculateCombinations(50, 4) * calculateCombinations(45, 1) * powerballNumbers).toLocaleString()}`, description: '4 main + powerball' },
        { division: 'Match 4', odds: `1 in ${(calculateCombinations(50, 4) * calculateCombinations(45, 1)).toLocaleString()}`, description: '4 main numbers' },
        { division: 'Match 3 + Powerball', odds: `1 in ${Math.round((calculateCombinations(50, 3) * calculateCombinations(47, 2) * powerballNumbers) / powerballNumbers).toLocaleString()}`, description: '3 main + powerball' },
        { division: 'Match 3', odds: `1 in ${Math.round(calculateCombinations(50, 3) * calculateCombinations(47, 2)).toLocaleString()}`, description: '3 main numbers' },
        { division: 'Match 2 + Powerball', odds: `1 in ${Math.round(calculateCombinations(50, 2) * calculateCombinations(48, 3) / powerballNumbers).toLocaleString()}`, description: '2 main + powerball' },
        { division: 'Match 1 + Powerball', odds: `1 in ${Math.round(calculateCombinations(50, 1) * calculateCombinations(49, 4) / powerballNumbers).toLocaleString()}`, description: '1 main + powerball' },
        { division: 'Match Powerball', odds: `1 in ${powerballNumbers}`, description: 'Powerball only' }
      );
    } else if (gameId === 'daily-lotto') {
      // Daily Lotto odds calculation
      const combinations = calculateCombinations(36, 5);
      
      oddsResults.push(
        { division: 'Match 5', odds: `1 in ${combinations.toLocaleString()}`, description: 'All 5 numbers' },
        { division: 'Match 4', odds: `1 in ${Math.round(combinations / calculateCombinations(5, 4)).toLocaleString()}`, description: '4 numbers' },
        { division: 'Match 3', odds: `1 in ${Math.round(combinations / calculateCombinations(5, 3)).toLocaleString()}`, description: '3 numbers' },
        { division: 'Match 2', odds: `1 in ${Math.round(combinations / calculateCombinations(5, 2)).toLocaleString()}`, description: '2 numbers' }
      );
    } else {
      // Lotto, Lotto Plus 1 & 2 odds calculation
      const combinations = calculateCombinations(52, 6);
      
      oddsResults.push(
        { division: 'Match 6', odds: `1 in ${combinations.toLocaleString()}`, description: 'Jackpot - All 6 numbers' },
        { division: 'Match 5 + Bonus', odds: `1 in ${Math.round(combinations / 6).toLocaleString()}`, description: '5 numbers + bonus ball' },
        { division: 'Match 5', odds: `1 in ${Math.round(combinations / calculateCombinations(6, 5)).toLocaleString()}`, description: '5 numbers' },
        { division: 'Match 4 + Bonus', odds: `1 in ${Math.round(combinations / (calculateCombinations(6, 4) * 6)).toLocaleString()}`, description: '4 numbers + bonus ball' },
        { division: 'Match 4', odds: `1 in ${Math.round(combinations / calculateCombinations(6, 4)).toLocaleString()}`, description: '4 numbers' },
        { division: 'Match 3 + Bonus', odds: `1 in ${Math.round(combinations / (calculateCombinations(6, 3) * 6)).toLocaleString()}`, description: '3 numbers + bonus ball' },
        { division: 'Match 3', odds: `1 in ${Math.round(combinations / calculateCombinations(6, 3)).toLocaleString()}`, description: '3 numbers' }
      );
    }

    setResults(oddsResults);
  };

  const handleGameChange = (gameId: string) => {
    setSelectedGame(gameId);
    if (gameId) {
      // Calculate odds will be called when config loads
    } else {
      setResults([]);
    }
  };

  // Calculate odds when config changes
  React.useEffect(() => {
    if (selectedGame && config) {
      calculateOdds(selectedGame);
    }
  }, [selectedGame, config]);

  const loading = configsLoading || configLoading;

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Calculator className="h-12 w-12 text-teal-600 mr-4" />
            <h1 className="text-3xl font-bold text-teal-800">Odds Calculator</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Calculate your chances of winning for each prize division in South African lottery games.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Game
            </label>
            <select
              value={selectedGame}
              onChange={(e) => handleGameChange(e.target.value)}
              disabled={loading}
              className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
            >
              <option value="">{loading ? 'Loading games...' : 'Select a game to calculate odds'}</option>
              {gameConfigs.map(game => (
                <option key={game.id} value={game.id}>
                  {game.name}
                </option>
              ))}
            </select>
          </div>

          {results.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Odds for {gameConfigs.find(g => g.id === selectedGame)?.name}
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Prize Division
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Odds of Winning
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {results.map((result, index) => (
                      <tr key={index} className={index === 0 ? 'bg-yellow-50' : 'hover:bg-gray-50'}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {result.division}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-teal-600 font-semibold">
                          {result.odds}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {result.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">Understanding Odds</h3>
          <div className="space-y-2 text-sm text-blue-700">
            <p>• Odds represent the probability of winning each prize division</p>
            <p>• "1 in X" means you have 1 chance in X of winning that prize</p>
            <p>• Lower numbers mean better odds (easier to win)</p>
            <p>• These are theoretical odds - actual results may vary</p>
            <p>• Remember to play responsibly and within your means</p>
          </div>
        </div>
      </div>
    </div>
  );
};