import React, { useState } from 'react';
import { useGameConfigs, useGameConfig } from '../config/gameConfig';
import { useDraws } from '../hooks/useSupabaseData';
import { Breadcrumb } from '../components/Breadcrumb';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { drawToResult } from '../utils/supabaseAdapters';

interface NumberFrequency {
  number: number;
  frequency: number;
  percentage: number;
}

export const HotColdNumbers: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState('');
  const [hotNumbers, setHotNumbers] = useState<NumberFrequency[]>([]);
  const [coldNumbers, setColdNumbers] = useState<NumberFrequency[]>([]);
  const [totalDraws, setTotalDraws] = useState(0);
  
  const { gameConfigs, loading: configsLoading } = useGameConfigs();
  const { gameConfig: config, loading: configLoading } = useGameConfig(selectedGame);
  const { draws, loading: drawsLoading } = useDraws(selectedGame);

  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'Hot & Cold Numbers', path: '/tools/hot-cold-numbers' }
  ];

  const analyzeNumbers = (gameId: string) => {
    if (!config || draws.length === 0) return;
    
    const results = draws.map(drawToResult);
    if (!config.ballRange || results.length === 0) return;

    const { min, max } = config.ballRange;
    const frequency: { [key: number]: number } = {};

    // Initialize frequency counter
    for (let i = min; i <= max; i++) {
      frequency[i] = 0;
    }

    // Count frequency of each number
    results.forEach(draw => {
      draw.numbers.forEach(number => {
        if (frequency[number] !== undefined) {
          frequency[number]++;
        }
      });
    });

    // Convert to array and calculate percentages
    const numberFrequencies: NumberFrequency[] = Object.entries(frequency)
      .map(([number, freq]) => ({
        number: parseInt(number),
        frequency: freq,
        percentage: (freq / results.length) * 100
      }))
      .sort((a, b) => b.frequency - a.frequency);

    // Get hot numbers (top 10)
    const hot = numberFrequencies.slice(0, 10);
    
    // Get cold numbers (bottom 10)
    const cold = numberFrequencies.slice(-10).reverse();

    setHotNumbers(hot);
    setColdNumbers(cold);
    setTotalDraws(results.length);
  };

  const handleGameChange = (gameId: string) => {
    setSelectedGame(gameId);
    setHotNumbers([]);
    setColdNumbers([]);
    setTotalDraws(0);
  };

  // Analyze numbers when config and draws change
  React.useEffect(() => {
    if (selectedGame && config && draws.length > 0) {
      analyzeNumbers(selectedGame);
    }
  }, [selectedGame, config, draws]);

  const loading = configsLoading || configLoading || drawsLoading;

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <BarChart3 className="h-12 w-12 text-teal-600 mr-4" />
            <h1 className="text-3xl font-bold text-teal-800">Hot & Cold Numbers</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover which numbers are drawn most frequently (hot) and least frequently (cold) in recent draws.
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
              <option value="">{loading ? 'Loading games...' : 'Select a game to analyze'}</option>
              {gameConfigs.map(game => (
                <option key={game.id} value={game.id}>
                  {game.name}
                </option>
              ))}
            </select>
          </div>

          {totalDraws > 0 && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                Analysis based on <span className="font-semibold">{totalDraws}</span> recent draws for{' '}
                <span className="font-semibold">{config?.name}</span>
              </p>
            </div>
          )}

          {hotNumbers.length > 0 && coldNumbers.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Hot Numbers */}
              <div className="bg-red-50 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="h-6 w-6 text-red-600 mr-2" />
                  <h3 className="text-xl font-bold text-red-800">Hot Numbers</h3>
                </div>
                <p className="text-sm text-red-600 mb-4">Most frequently drawn numbers</p>
                
                <div className="space-y-3">
                  {hotNumbers.map((item, index) => (
                    <div key={item.number} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                      <div className="flex items-center">
                        <span className="text-xs font-medium text-gray-500 w-6">#{index + 1}</span>
                        <div className={`w-10 h-10 ${config?.numberColor || 'bg-red-500'} text-white rounded-full flex items-center justify-center font-bold ml-3`}>
                          {item.number}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-800">{item.frequency} times</div>
                        <div className="text-xs text-gray-500">{item.percentage.toFixed(1)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cold Numbers */}
              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <TrendingDown className="h-6 w-6 text-blue-600 mr-2" />
                  <h3 className="text-xl font-bold text-blue-800">Cold Numbers</h3>
                </div>
                <p className="text-sm text-blue-600 mb-4">Least frequently drawn numbers</p>
                
                <div className="space-y-3">
                  {coldNumbers.map((item, index) => (
                    <div key={item.number} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                      <div className="flex items-center">
                        <span className="text-xs font-medium text-gray-500 w-6">#{index + 1}</span>
                        <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold ml-3">
                          {item.number}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-800">{item.frequency} times</div>
                        <div className="text-xs text-gray-500">{item.percentage.toFixed(1)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-yellow-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-yellow-800 mb-3">Important Note</h3>
          <div className="space-y-2 text-sm text-yellow-700">
            <p>• Past results do not influence future draws - each draw is completely random</p>
            <p>• Hot and cold numbers are for entertainment and analysis purposes only</p>
            <p>• Every number has an equal chance of being drawn in each draw</p>
            <p>• Use this information responsibly and remember that lottery games are games of chance</p>
          </div>
        </div>
      </div>
    </div>
  );
};