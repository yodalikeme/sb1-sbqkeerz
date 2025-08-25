import React, { useState } from 'react';
import { useGameConfigs, useGameConfig } from '../config/gameConfig';
import { useDraws } from '../hooks/useSupabaseData';
import { Breadcrumb } from '../components/Breadcrumb';
import { BarChart3 } from 'lucide-react';
import { drawToResult } from '../utils/supabaseAdapters';

interface NumberStats {
  number: number;
  frequency: number;
  percentage: number;
  lastDrawn: string;
  daysSinceDrawn: number;
}

export const FrequencyAnalysis: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState('');
  const [numberStats, setNumberStats] = useState<NumberStats[]>([]);
  const [sortBy, setSortBy] = useState<'frequency' | 'number' | 'lastDrawn'>('frequency');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  const { gameConfigs, loading: configsLoading } = useGameConfigs();
  const { gameConfig: config, loading: configLoading } = useGameConfig(selectedGame);
  const { draws, loading: drawsLoading } = useDraws(selectedGame);

  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'Frequency Analysis', path: '/tools/frequency-analysis' }
  ];

  const analyzeFrequency = (gameId: string) => {
    if (!config || draws.length === 0) return;
    
    const results = draws.map(drawToResult);
    if (!config.ballRange || results.length === 0) return;

    const { min, max } = config.ballRange;
    const stats: { [key: number]: { frequency: number; lastDrawn: string } } = {};

    // Initialize stats
    for (let i = min; i <= max; i++) {
      stats[i] = { frequency: 0, lastDrawn: '' };
    }

    // Analyze each draw
    results.forEach(draw => {
      draw.numbers.forEach(number => {
        if (stats[number]) {
          stats[number].frequency++;
          if (!stats[number].lastDrawn || new Date(draw.drawDate) > new Date(stats[number].lastDrawn)) {
            stats[number].lastDrawn = draw.drawDate;
          }
        }
      });
    });

    // Convert to array with additional calculations
    const numberStatsArray: NumberStats[] = Object.entries(stats)
      .map(([number, data]) => {
        const daysSinceDrawn = data.lastDrawn 
          ? Math.floor((new Date().getTime() - new Date(data.lastDrawn).getTime()) / (1000 * 60 * 60 * 24))
          : 999;
        
        return {
          number: parseInt(number),
          frequency: data.frequency,
          percentage: (data.frequency / results.length) * 100,
          lastDrawn: data.lastDrawn || 'Never',
          daysSinceDrawn
        };
      });

    setNumberStats(numberStatsArray);
  };

  const handleGameChange = (gameId: string) => {
    setSelectedGame(gameId);
    setNumberStats([]);
  };

  // Analyze frequency when config and draws change
  React.useEffect(() => {
    if (selectedGame && config && draws.length > 0) {
      analyzeFrequency(selectedGame);
    }
  }, [selectedGame, config, draws]);

  const sortedStats = [...numberStats].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'frequency':
        comparison = a.frequency - b.frequency;
        break;
      case 'number':
        comparison = a.number - b.number;
        break;
      case 'lastDrawn':
        comparison = a.daysSinceDrawn - b.daysSinceDrawn;
        break;
    }
    
    return sortOrder === 'desc' ? -comparison : comparison;
  });

  const totalDraws = draws.length;
  const loading = configsLoading || configLoading || drawsLoading;

  const getFrequencyColor = (frequency: number, maxFreq: number) => {
    const intensity = frequency / maxFreq;
    if (intensity > 0.8) return 'bg-red-500';
    if (intensity > 0.6) return 'bg-orange-500';
    if (intensity > 0.4) return 'bg-yellow-500';
    if (intensity > 0.2) return 'bg-green-500';
    return 'bg-blue-500';
  };

  const maxFrequency = Math.max(...numberStats.map(stat => stat.frequency));

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <BarChart3 className="h-12 w-12 text-teal-600 mr-4" />
            <h1 className="text-3xl font-bold text-teal-800">Frequency Analysis</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive analysis of number patterns and frequency charts for all lottery games.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
              >
                <option value="frequency">Frequency</option>
                <option value="number">Number</option>
                <option value="lastDrawn">Last Drawn</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>

          {totalDraws > 0 && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                Analysis based on <span className="font-semibold">{totalDraws}</span> draws for{' '}
                <span className="font-semibold">{config?.name}</span>
              </p>
            </div>
          )}

          {sortedStats.length > 0 && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Number
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Frequency
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Percentage
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Drawn
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Days Ago
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Visual
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sortedStats.map((stat) => (
                    <tr key={stat.number} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`w-10 h-10 ${config?.numberColor || 'bg-teal-500'} text-white rounded-full flex items-center justify-center font-bold`}>
                          {stat.number}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {stat.frequency}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {stat.percentage.toFixed(1)}%
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {stat.lastDrawn === 'Never' ? 'Never' : new Date(stat.lastDrawn).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {stat.daysSinceDrawn === 999 ? 'N/A' : stat.daysSinceDrawn}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${getFrequencyColor(stat.frequency, maxFrequency)}`}
                            style={{ width: `${(stat.frequency / maxFrequency) * 100}%` }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">Understanding the Data</h3>
            <div className="space-y-2 text-sm text-blue-700">
              <p>• <strong>Frequency:</strong> How many times the number has been drawn</p>
              <p>• <strong>Percentage:</strong> Frequency as a percentage of total draws</p>
              <p>• <strong>Last Drawn:</strong> Most recent date the number appeared</p>
              <p>• <strong>Days Ago:</strong> Number of days since last appearance</p>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-yellow-800 mb-3">Important Reminder</h3>
            <div className="space-y-2 text-sm text-yellow-700">
              <p>• Past frequency does not predict future results</p>
              <p>• Each draw is independent and random</p>
              <p>• All numbers have equal probability in each draw</p>
              <p>• Use this data for analysis and entertainment only</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};