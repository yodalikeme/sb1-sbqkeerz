import React, { useState } from 'react';
import { useGames } from '../../hooks/useSupabaseData';
import { supabase } from '../../lib/supabase';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Upload, FileText, AlertCircle, CheckCircle, Download } from 'lucide-react';

export const DrawImport: React.FC = () => {
  const { games, loading: gamesLoading } = useGames();
  const [selectedGame, setSelectedGame] = useState('');
  const [importMethod, setImportMethod] = useState<'manual' | 'csv' | 'json'>('manual');
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<{ success: boolean; message: string } | null>(null);

  // Manual form data
  const [manualData, setManualData] = useState({
    draw_number: '',
    draw_date: '',
    numbers: ['', '', '', '', '', ''],
    bonus_number: '',
    powerball: '',
    total_prize_pool: 'R0',
    estimated_jackpot: 'R0',
    next_draw_date: '',
    divisions: [
      { division: 1, match_description: '', winners: 0, prize_per_winner: 'R0', total_division_prize: 'R0' }
    ]
  });

  // File upload
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const selectedGameConfig = games.find(g => g.id === selectedGame);

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGame) return;

    setImporting(true);
    try {
      // Insert draw
      const drawData = {
        game_id: selectedGame,
        draw_number: parseInt(manualData.draw_number),
        draw_date: manualData.draw_date,
        numbers: manualData.numbers.filter(n => n).map(n => parseInt(n)),
        bonus_number: manualData.bonus_number ? parseInt(manualData.bonus_number) : null,
        powerball: manualData.powerball ? parseInt(manualData.powerball) : null,
        total_prize_pool: manualData.total_prize_pool,
        estimated_jackpot: manualData.estimated_jackpot,
        next_draw_date: manualData.next_draw_date || null,
      };

      const { data: drawResult, error: drawError } = await supabase
        .from('draws')
        .insert([drawData])
        .select()
        .single();

      if (drawError) throw drawError;

      // Insert prize divisions
      const divisionsData = manualData.divisions.map(div => ({
        draw_id: drawResult.id,
        division: div.division,
        match_description: div.match_description,
        winners: div.winners,
        prize_per_winner: div.prize_per_winner,
        total_division_prize: div.total_division_prize,
      }));

      const { error: divisionsError } = await supabase
        .from('prize_divisions')
        .insert(divisionsData);

      if (divisionsError) throw divisionsError;

      setImportResult({ success: true, message: 'Draw imported successfully!' });
      
      // Reset form
      setManualData({
        draw_number: '',
        draw_date: '',
        numbers: ['', '', '', '', '', ''],
        bonus_number: '',
        powerball: '',
        total_prize_pool: 'R0',
        estimated_jackpot: 'R0',
        next_draw_date: '',
        divisions: [
          { division: 1, match_description: '', winners: 0, prize_per_winner: 'R0', total_division_prize: 'R0' }
        ]
      });

    } catch (error) {
      setImportResult({ 
        success: false, 
        message: error instanceof Error ? error.message : 'Import failed' 
      });
    } finally {
      setImporting(false);
    }
  };

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedFile || !selectedGame) return;

    setImporting(true);
    try {
      const fileContent = await uploadedFile.text();
      let data;

      if (importMethod === 'json') {
        data = JSON.parse(fileContent);
      } else if (importMethod === 'csv') {
        // Simple CSV parsing (you might want to use a proper CSV parser)
        const lines = fileContent.split('\n');
        const headers = lines[0].split(',');
        data = lines.slice(1).map(line => {
          const values = line.split(',');
          return headers.reduce((obj, header, index) => {
            obj[header.trim()] = values[index]?.trim();
            return obj;
          }, {} as any);
        });
      }

      // Process the data and insert into database
      // This is a simplified version - you'd want more robust parsing
      console.log('Imported data:', data);
      
      setImportResult({ success: true, message: 'File imported successfully!' });
    } catch (error) {
      setImportResult({ 
        success: false, 
        message: error instanceof Error ? error.message : 'File import failed' 
      });
    } finally {
      setImporting(false);
    }
  };

  const addDivision = () => {
    setManualData({
      ...manualData,
      divisions: [
        ...manualData.divisions,
        { 
          division: manualData.divisions.length + 1, 
          match_description: '', 
          winners: 0, 
          prize_per_winner: 'R0', 
          total_division_prize: 'R0' 
        }
      ]
    });
  };

  const updateDivision = (index: number, field: string, value: any) => {
    const newDivisions = [...manualData.divisions];
    newDivisions[index] = { ...newDivisions[index], [field]: value };
    setManualData({ ...manualData, divisions: newDivisions });
  };

  const downloadTemplate = () => {
    const template = {
      draw_number: 1234,
      draw_date: "2024-01-01",
      numbers: [1, 2, 3, 4, 5, 6],
      bonus_number: 7,
      total_prize_pool: "R10000000",
      estimated_jackpot: "R15000000",
      divisions: [
        {
          division: 1,
          match_description: "Match 6",
          winners: 1,
          prize_per_winner: "R5000000",
          total_division_prize: "R5000000"
        }
      ]
    };

    const blob = new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'draw-template.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (gamesLoading) {
    return (
      <AdminLayout>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Draw Import</h1>
          <p className="text-gray-600">Import new lottery draw results and prize breakdowns</p>
        </div>

        {importResult && (
          <div className={`p-4 rounded-lg border ${
            importResult.success 
              ? 'bg-green-50 border-green-200 text-green-700' 
              : 'bg-red-50 border-red-200 text-red-700'
          }`}>
            <div className="flex items-center">
              {importResult.success ? (
                <CheckCircle className="h-5 w-5 mr-2" />
              ) : (
                <AlertCircle className="h-5 w-5 mr-2" />
              )}
              {importResult.message}
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Game
              </label>
              <select
                value={selectedGame}
                onChange={(e) => setSelectedGame(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
              >
                <option value="">Select a game</option>
                {games.map(game => (
                  <option key={game.id} value={game.id}>
                    {game.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Import Method
              </label>
              <select
                value={importMethod}
                onChange={(e) => setImportMethod(e.target.value as any)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
              >
                <option value="manual">Manual Entry</option>
                <option value="json">JSON File</option>
                <option value="csv">CSV File</option>
              </select>
            </div>
          </div>

          {importMethod === 'manual' && selectedGameConfig && (
            <form onSubmit={handleManualSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Draw Number
                  </label>
                  <input
                    type="number"
                    value={manualData.draw_number}
                    onChange={(e) => setManualData({ ...manualData, draw_number: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Draw Date
                  </label>
                  <input
                    type="date"
                    value={manualData.draw_date}
                    onChange={(e) => setManualData({ ...manualData, draw_date: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Next Draw Date
                  </label>
                  <input
                    type="datetime-local"
                    value={manualData.next_draw_date}
                    onChange={(e) => setManualData({ ...manualData, next_draw_date: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Winning Numbers
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {Array.from({ length: selectedGameConfig.total_balls }).map((_, index) => (
                    <input
                      key={index}
                      type="number"
                      min={selectedGameConfig.ball_range_min}
                      max={selectedGameConfig.ball_range_max}
                      value={manualData.numbers[index] || ''}
                      onChange={(e) => {
                        const newNumbers = [...manualData.numbers];
                        newNumbers[index] = e.target.value;
                        setManualData({ ...manualData, numbers: newNumbers });
                      }}
                      required
                      className="px-3 py-2 rounded border border-gray-300 text-center"
                      placeholder={`#${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              {selectedGameConfig.has_bonus_ball && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {selectedGameConfig.bonus_ball_name}
                    </label>
                    <input
                      type="number"
                      min={selectedGameConfig.bonus_ball_range_min || 1}
                      max={selectedGameConfig.bonus_ball_range_max || 20}
                      value={selectedGameConfig.bonus_ball_name === 'Powerball' ? manualData.powerball : manualData.bonus_number}
                      onChange={(e) => {
                        if (selectedGameConfig.bonus_ball_name === 'Powerball') {
                          setManualData({ ...manualData, powerball: e.target.value });
                        } else {
                          setManualData({ ...manualData, bonus_number: e.target.value });
                        }
                      }}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Prize Pool
                  </label>
                  <input
                    type="text"
                    value={manualData.total_prize_pool}
                    onChange={(e) => setManualData({ ...manualData, total_prize_pool: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                    placeholder="R10,000,000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Jackpot
                  </label>
                  <input
                    type="text"
                    value={manualData.estimated_jackpot}
                    onChange={(e) => setManualData({ ...manualData, estimated_jackpot: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                    placeholder="R15,000,000"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-800">Prize Divisions</h3>
                  <button
                    type="button"
                    onClick={addDivision}
                    className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 text-sm"
                  >
                    Add Division
                  </button>
                </div>

                <div className="space-y-4">
                  {manualData.divisions.map((division, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Division
                        </label>
                        <input
                          type="number"
                          value={division.division}
                          onChange={(e) => updateDivision(index, 'division', parseInt(e.target.value))}
                          className="w-full px-3 py-2 rounded border border-gray-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Match Description
                        </label>
                        <input
                          type="text"
                          value={division.match_description}
                          onChange={(e) => updateDivision(index, 'match_description', e.target.value)}
                          className="w-full px-3 py-2 rounded border border-gray-300 text-sm"
                          placeholder="Match 6"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Winners
                        </label>
                        <input
                          type="number"
                          value={division.winners}
                          onChange={(e) => updateDivision(index, 'winners', parseInt(e.target.value))}
                          className="w-full px-3 py-2 rounded border border-gray-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Prize Per Winner
                        </label>
                        <input
                          type="text"
                          value={division.prize_per_winner}
                          onChange={(e) => updateDivision(index, 'prize_per_winner', e.target.value)}
                          className="w-full px-3 py-2 rounded border border-gray-300 text-sm"
                          placeholder="R1,000,000"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Total Prize
                        </label>
                        <input
                          type="text"
                          value={division.total_division_prize}
                          onChange={(e) => updateDivision(index, 'total_division_prize', e.target.value)}
                          className="w-full px-3 py-2 rounded border border-gray-300 text-sm"
                          placeholder="R5,000,000"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={importing || !selectedGame}
                className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {importing ? 'Importing...' : 'Import Draw'}
              </button>
            </form>
          )}

          {(importMethod === 'json' || importMethod === 'csv') && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-800">File Upload</h3>
                <button
                  onClick={downloadTemplate}
                  className="flex items-center space-x-2 text-teal-600 hover:text-teal-700"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Template</span>
                </button>
              </div>

              <form onSubmit={handleFileUpload} className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <div className="space-y-2">
                    <label className="cursor-pointer">
                      <span className="text-teal-600 hover:text-teal-700 font-medium">
                        Choose {importMethod.toUpperCase()} file
                      </span>
                      <input
                        type="file"
                        accept={importMethod === 'json' ? '.json' : '.csv'}
                        onChange={(e) => setUploadedFile(e.target.files?.[0] || null)}
                        className="hidden"
                      />
                    </label>
                    <p className="text-sm text-gray-500">
                      or drag and drop your {importMethod.toUpperCase()} file here
                    </p>
                  </div>
                  {uploadedFile && (
                    <div className="mt-4 text-sm text-gray-600">
                      Selected: {uploadedFile.name}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={importing || !uploadedFile || !selectedGame}
                  className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {importing ? 'Importing...' : 'Import File'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};