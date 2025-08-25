import React, { useState } from 'react';
import { useGameConfigs, useGameConfig } from '../config/gameConfig';
import { useDraws, useSearchDraws } from '../hooks/useSupabaseData';
import { Breadcrumb } from '../components/Breadcrumb';
import { PrizeBreakdown } from '../components/PrizeBreakdown';
import { Clock, Calendar, Search } from 'lucide-react';
import { drawToResult } from '../utils/supabaseAdapters';

export const DrawHistory: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [resultsPerPage] = useState(5);
  
  const { gameConfigs, loading: configsLoading } = useGameConfigs();
  const { gameConfig: config, loading: configLoading } = useGameConfig(selectedGame);
  const { draws: searchDraws, loading: searchLoading } = useSearchDraws(selectedGame, searchTerm);
  const { draws: allDraws, loading: drawsLoading } = useDraws(selectedGame);

  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'Draw History', path: '/tools/draw-history' }
  ];

  // Use search results if searching, otherwise use all draws
  const draws = searchTerm ? searchDraws : allDraws;
  const results = draws.map(drawToResult);
  const loading = configsLoading || configLoading || (searchTerm ? searchLoading : drawsLoading);

  // Filter results based on search term
  const filteredResults = results;

  // Pagination
  const totalPages = Math.ceil(filteredResults.length / resultsPerPage);
  const startIndex = (currentPage - 1) * resultsPerPage;
  const endIndex = startIndex + resultsPerPage;
  const currentResults = filteredResults.slice(startIndex, endIndex);

  const handleGameChange = (gameId: string) => {
    setSelectedGame(gameId);
    setCurrentPage(1);
    setSearchTerm('');
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading && selectedGame) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb paths={paths} />
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Clock className="h-12 w-12 text-teal-600 mr-4" />
              <h1 className="text-3xl font-bold text-teal-800">Draw History</h1>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse complete historical draw results for all South African lottery games.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 animate-pulse">
            <div className="h-12 bg-gray-200 rounded mb-6"></div>
            <div className="space-y-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Clock className="h-12 w-12 text-teal-600 mr-4" />
            <h1 className="text-3xl font-bold text-teal-800">Draw History</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse complete historical draw results for all South African lottery games.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Game
              </label>
              <select
                value={selectedGame}
                onChange={(e) => handleGameChange(e.target.value)}
                disabled={configsLoading}
                className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
              >
                <option value="">{configsLoading ? 'Loading games...' : 'Select a game'}</option>
                {gameConfigs.map(game => (
                  <option key={game.id} value={game.id}>
                    {game.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  disabled={!selectedGame || loading}
                  placeholder="Search by draw number, date, or numbers..."
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
            </div>
          </div>

          {allDraws.length > 0 && (
            <div className="mb-4 p-4 bg-gray-50 rounded-lg flex items-center justify-between">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                <span>
                  Showing {filteredResults.length} of {allDraws.length} draws for {config?.name}
                </span>
              </div>
              
              {totalPages > 1 && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  
                  <span className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}

          {currentResults.length > 0 && config && (
            <div className="space-y-8">
              {currentResults.map((result) => (
                <div key={result.drawNumber} className="border-b border-gray-200 pb-8 last:border-b-0">
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-teal-800">
                        Draw #{result.drawNumber}
                      </h3>
                      <div className="text-sm text-gray-600">
                        {new Date(result.drawDate).toLocaleDateString('en-ZA', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 items-center justify-center">
                      {result.numbers.map((number, index) => (
                        <div
                          key={index}
                          className={`w-12 h-12 ${config.numberColor} text-white rounded-full flex items-center justify-center text-lg font-bold`}
                        >
                          {number}
                        </div>
                      ))}
                      {(result.bonusNumber || result.powerball) && (
                        <>
                          <span className="text-gray-500 mx-2">+</span>
                          <div
                            className={`w-12 h-12 ${config.bonusColor} text-white rounded-full flex items-center justify-center text-lg font-bold`}
                          >
                            {result.bonusNumber || result.powerball}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <PrizeBreakdown
                    divisions={result.divisions}
                    totalPrize={result.totalPrize}
                  />
                </div>
              ))}
            </div>
          )}

          {selectedGame && filteredResults.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">No Results Found</h3>
              <p className="text-gray-500">
                {searchTerm 
                  ? `No draws found matching "${searchTerm}"`
                  : 'No historical data available for this game'
                }
              </p>
            </div>
          )}
        </div>

        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">Search Tips</h3>
          <div className="space-y-2 text-sm text-blue-700">
            <p>• Search by draw number (e.g., "2424")</p>
            <p>• Search by date (e.g., "2024-03-20")</p>
            <p>• Search by specific numbers (e.g., "7" to find all draws containing 7)</p>
            <p>• Use the pagination controls to browse through all historical draws</p>
          </div>
        </div>
      </div>
    </div>
  );
};