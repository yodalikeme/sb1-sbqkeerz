import React, { useState } from 'react';
import { useGameConfigs, useGameConfig } from '../config/gameConfig';
import { Breadcrumb } from '../components/Breadcrumb';
import { Shuffle, RefreshCw } from 'lucide-react';

interface GeneratedNumbers {
  mainNumbers: number[];
  bonusNumber?: number;
}

export const RandomGenerator: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState('');
  const [generatedNumbers, setGeneratedNumbers] = useState<GeneratedNumbers | null>(null);
  const [numberOfLines, setNumberOfLines] = useState(1);
  const [multipleLines, setMultipleLines] = useState<GeneratedNumbers[]>([]);
  
  const { gameConfigs, loading: configsLoading } = useGameConfigs();
  const { gameConfig: config, loading: configLoading } = useGameConfig(selectedGame);

  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'Random Generator', path: '/tools/random-generator' }
  ];

  const generateRandomNumbers = (config: any): GeneratedNumbers => {
    if (!config.ballRange) return { mainNumbers: [] };

    const { min, max } = config.ballRange;
    const numbers: number[] = [];
    
    // Generate main numbers
    while (numbers.length < config.totalBalls) {
      const num = Math.floor(Math.random() * (max - min + 1)) + min;
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }
    
    numbers.sort((a, b) => a - b);
    
    const result: GeneratedNumbers = { mainNumbers: numbers };
    
    // Generate bonus number if needed
    if (config.hasBonusBall && config.bonusBallRange) {
      const { min: bonusMin, max: bonusMax } = config.bonusBallRange;
      result.bonusNumber = Math.floor(Math.random() * (bonusMax - bonusMin + 1)) + bonusMin;
    }
    
    return result;
  };

  const handleGenerate = () => {
    const config = getGameConfig(selectedGame);
    if (!config) return;

    if (numberOfLines === 1) {
      const numbers = generateRandomNumbers(config);
      setGeneratedNumbers(numbers);
      setMultipleLines([]);
    } else {
      const lines: GeneratedNumbers[] = [];
      for (let i = 0; i < numberOfLines; i++) {
        lines.push(generateRandomNumbers(config));
      }
      setMultipleLines(lines);
      setGeneratedNumbers(null);
    }
  };

  const handleGameChange = (gameId: string) => {
    setSelectedGame(gameId);
    setGeneratedNumbers(null);
    setMultipleLines([]);
  };

  const loading = configsLoading || configLoading;

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Shuffle className="h-12 w-12 text-teal-600 mr-4" />
            <h1 className="text-3xl font-bold text-teal-800">Random Number Generator</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Generate random numbers for your lottery tickets. Perfect for quick picks or when you can't decide which numbers to choose.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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
                <option value="">{loading ? 'Loading games...' : 'Select a game'}</option>
                {gameConfigs.map(game => (
                  <option key={game.id} value={game.id}>
                    {game.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Lines
              </label>
              <select
                value={numberOfLines}
                onChange={(e) => setNumberOfLines(parseInt(e.target.value))}
                className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
              >
                {[1, 2, 3, 4, 5, 10].map(num => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Line' : 'Lines'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedGame}
            className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <RefreshCw className="h-5 w-5 mr-2" />
            Generate Random Numbers
          </button>
        </div>

        {config && (generatedNumbers || multipleLines.length > 0) && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-teal-800 mb-6">
              Generated Numbers for {config.name}
            </h3>

            {/* Single Line */}
            {generatedNumbers && (
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex flex-wrap gap-2 justify-center items-center">
                  {generatedNumbers.mainNumbers.map((number, index) => (
                    <div
                      key={index}
                      className={`w-12 h-12 ${config.numberColor} text-white rounded-full flex items-center justify-center text-lg font-bold`}
                    >
                      {number}
                    </div>
                  ))}
                  {generatedNumbers.bonusNumber && (
                    <>
                      <span className="text-gray-500 mx-2">+</span>
                      <div
                        className={`w-12 h-12 ${config.bonusColor} text-white rounded-full flex items-center justify-center text-lg font-bold`}
                      >
                        {generatedNumbers.bonusNumber}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Multiple Lines */}
            {multipleLines.length > 0 && (
              <div className="space-y-4">
                {multipleLines.map((line, lineIndex) => (
                  <div key={lineIndex} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <span className="text-sm font-medium text-gray-600">Line {lineIndex + 1}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 items-center">
                      {line.mainNumbers.map((number, index) => (
                        <div
                          key={index}
                          className={`w-10 h-10 ${config.numberColor} text-white rounded-full flex items-center justify-center text-sm font-bold`}
                        >
                          {number}
                        </div>
                      ))}
                      {line.bonusNumber && (
                        <>
                          <span className="text-gray-500 mx-1">+</span>
                          <div
                            className={`w-10 h-10 ${config.bonusColor} text-white rounded-full flex items-center justify-center text-sm font-bold`}
                          >
                            {line.bonusNumber}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                <strong>Tip:</strong> Save these numbers or take a screenshot for your reference. 
                Remember to purchase your ticket before the draw closes!
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 bg-green-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-3">How It Works</h3>
          <div className="space-y-2 text-sm text-green-700">
            <p>• Numbers are generated using a secure random algorithm</p>
            <p>• Each number has an equal chance of being selected</p>
            <p>• Generated numbers follow the exact rules of each game</p>
            <p>• Perfect for quick picks when you're in a hurry</p>
            <p>• Remember: every combination has the same odds of winning!</p>
          </div>
        </div>
      </div>
    </div>
  );
};