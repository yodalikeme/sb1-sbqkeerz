import React, { useState } from 'react';
import { useGames } from '../../hooks/useSupabaseData';
import { supabase } from '../../lib/supabase';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Plus, Edit, Trash2, Save, X, AlertCircle } from 'lucide-react';

export const GamesManagement: React.FC = () => {
  const { games, loading, error } = useGames();
  const [editingGame, setEditingGame] = useState<any>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    logo_url: '',
    draw_days: [] as string[],
    draw_time: '21:00',
    background_color: 'bg-teal-600',
    number_color: 'bg-teal-500',
    bonus_color: 'bg-orange-500',
    total_balls: 6,
    ball_range_min: 1,
    ball_range_max: 52,
    has_bonus_ball: false,
    bonus_ball_range_min: null as number | null,
    bonus_ball_range_max: null as number | null,
    bonus_ball_name: null as string | null,
  });

  const dayOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Every day'];
  const colorOptions = [
    { label: 'Teal', value: 'bg-teal-500' },
    { label: 'Blue', value: 'bg-blue-500' },
    { label: 'Green', value: 'bg-green-500' },
    { label: 'Red', value: 'bg-red-500' },
    { label: 'Purple', value: 'bg-purple-500' },
    { label: 'Orange', value: 'bg-orange-500' },
    { label: 'Yellow', value: 'bg-yellow-500' },
  ];

  const handleEdit = (game: any) => {
    setEditingGame(game.id);
    setFormData({
      id: game.id,
      name: game.name,
      logo_url: game.logo_url || '',
      draw_days: game.draw_days,
      draw_time: game.draw_time,
      background_color: game.background_color,
      number_color: game.number_color,
      bonus_color: game.bonus_color,
      total_balls: game.total_balls,
      ball_range_min: game.ball_range_min,
      ball_range_max: game.ball_range_max,
      has_bonus_ball: game.has_bonus_ball,
      bonus_ball_range_min: game.bonus_ball_range_min,
      bonus_ball_range_max: game.bonus_ball_range_max,
      bonus_ball_name: game.bonus_ball_name,
    });
  };

  const handleAdd = () => {
    setShowAddForm(true);
    setFormData({
      id: '',
      name: '',
      logo_url: '',
      draw_days: [],
      draw_time: '21:00',
      background_color: 'bg-teal-600',
      number_color: 'bg-teal-500',
      bonus_color: 'bg-orange-500',
      total_balls: 6,
      ball_range_min: 1,
      ball_range_max: 52,
      has_bonus_ball: false,
      bonus_ball_range_min: null,
      bonus_ball_range_max: null,
      bonus_ball_name: null,
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editingGame) {
        // Update existing game
        const { error } = await supabase
          .from('games')
          .update(formData)
          .eq('id', editingGame);
        
        if (error) throw error;
      } else {
        // Add new game
        const { error } = await supabase
          .from('games')
          .insert([formData]);
        
        if (error) throw error;
      }
      
      setEditingGame(null);
      setShowAddForm(false);
      window.location.reload(); // Refresh to show changes
    } catch (err) {
      console.error('Error saving game:', err);
      alert('Error saving game. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (gameId: string) => {
    if (deleteConfirm !== gameId) {
      setDeleteConfirm(gameId);
      return;
    }

    try {
      const { error } = await supabase
        .from('games')
        .delete()
        .eq('id', gameId);
      
      if (error) throw error;
      
      setDeleteConfirm(null);
      window.location.reload(); // Refresh to show changes
    } catch (err) {
      console.error('Error deleting game:', err);
      alert('Error deleting game. Please try again.');
    }
  };

  const handleCancel = () => {
    setEditingGame(null);
    setShowAddForm(false);
    setDeleteConfirm(null);
  };

  const handleDayToggle = (day: string) => {
    const newDays = formData.draw_days.includes(day)
      ? formData.draw_days.filter(d => d !== day)
      : [...formData.draw_days, day];
    
    setFormData({ ...formData, draw_days: newDays });
  };

  if (loading) {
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Games Management</h1>
            <p className="text-gray-600">Configure lottery games and their settings</p>
          </div>
          <button
            onClick={handleAdd}
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Game</span>
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
              <span className="text-red-700">{error}</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Game</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Draw Days</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Draw Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Balls</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Range</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bonus</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {(showAddForm || editingGame) && (
                  <tr className="bg-blue-50">
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <input
                          type="text"
                          placeholder="Game ID"
                          value={formData.id}
                          onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                          disabled={!!editingGame}
                          className="w-full px-3 py-2 border rounded text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Game Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3 py-2 border rounded text-sm"
                        />
                        <input
                          type="url"
                          placeholder="Logo URL"
                          value={formData.logo_url}
                          onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
                          className="w-full px-3 py-2 border rounded text-sm"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {dayOptions.map(day => (
                          <label key={day} className="flex items-center text-sm">
                            <input
                              type="checkbox"
                              checked={formData.draw_days.includes(day)}
                              onChange={() => handleDayToggle(day)}
                              className="mr-2"
                            />
                            {day}
                          </label>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <input
                        type="time"
                        value={formData.draw_time}
                        onChange={(e) => setFormData({ ...formData, draw_time: e.target.value })}
                        className="px-3 py-2 border rounded text-sm"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <input
                        type="number"
                        value={formData.total_balls}
                        onChange={(e) => setFormData({ ...formData, total_balls: parseInt(e.target.value) })}
                        className="w-20 px-3 py-2 border rounded text-sm"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <input
                          type="number"
                          placeholder="Min"
                          value={formData.ball_range_min}
                          onChange={(e) => setFormData({ ...formData, ball_range_min: parseInt(e.target.value) })}
                          className="w-16 px-2 py-1 border rounded text-sm"
                        />
                        <input
                          type="number"
                          placeholder="Max"
                          value={formData.ball_range_max}
                          onChange={(e) => setFormData({ ...formData, ball_range_max: parseInt(e.target.value) })}
                          className="w-16 px-2 py-1 border rounded text-sm"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <label className="flex items-center text-sm">
                          <input
                            type="checkbox"
                            checked={formData.has_bonus_ball}
                            onChange={(e) => setFormData({ ...formData, has_bonus_ball: e.target.checked })}
                            className="mr-2"
                          />
                          Has Bonus
                        </label>
                        {formData.has_bonus_ball && (
                          <>
                            <input
                              type="text"
                              placeholder="Bonus Name"
                              value={formData.bonus_ball_name || ''}
                              onChange={(e) => setFormData({ ...formData, bonus_ball_name: e.target.value })}
                              className="w-full px-2 py-1 border rounded text-sm"
                            />
                            <div className="flex space-x-1">
                              <input
                                type="number"
                                placeholder="Min"
                                value={formData.bonus_ball_range_min || ''}
                                onChange={(e) => setFormData({ ...formData, bonus_ball_range_min: parseInt(e.target.value) || null })}
                                className="w-12 px-1 py-1 border rounded text-xs"
                              />
                              <input
                                type="number"
                                placeholder="Max"
                                value={formData.bonus_ball_range_max || ''}
                                onChange={(e) => setFormData({ ...formData, bonus_ball_range_max: parseInt(e.target.value) || null })}
                                className="w-12 px-1 py-1 border rounded text-xs"
                              />
                            </div>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={handleSave}
                          disabled={saving}
                          className="bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:bg-gray-400"
                        >
                          <Save className="h-4 w-4" />
                        </button>
                        <button
                          onClick={handleCancel}
                          className="bg-gray-600 text-white p-2 rounded hover:bg-gray-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
                
                {games.map((game) => (
                  <tr key={game.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        {game.logo_url && (
                          <img src={game.logo_url} alt={game.name} className="h-8 w-8 object-contain" />
                        )}
                        <div>
                          <div className="font-medium text-gray-800">{game.name}</div>
                          <div className="text-sm text-gray-500">{game.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {game.draw_days.join(', ')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {game.draw_time}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {game.total_balls}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {game.ball_range_min}-{game.ball_range_max}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {game.has_bonus_ball ? (
                        <div>
                          <div>{game.bonus_ball_name}</div>
                          <div className="text-xs">({game.bonus_ball_range_min}-{game.bonus_ball_range_max})</div>
                        </div>
                      ) : (
                        'No'
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(game)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(game.id)}
                          className={`${deleteConfirm === game.id ? 'text-red-800 bg-red-100' : 'text-red-600 hover:text-red-800'} p-1 rounded`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};