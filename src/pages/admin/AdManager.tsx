import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Plus, Edit, Trash2, Save, X, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';

interface Advertisement {
  id: string;
  name: string;
  position: string;
  content: string;
  link_url?: string;
  is_active: boolean;
  start_date?: string;
  end_date?: string;
  click_count: number;
  impression_count: number;
  created_at: string;
}

export const AdManager: React.FC = () => {
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingAd, setEditingAd] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    position: 'header-banner',
    content: '',
    link_url: '',
    is_active: true,
    start_date: '',
    end_date: '',
  });

  const adPositions = [
    { value: 'header-banner', label: 'Header Banner' },
    { value: 'sidebar-top', label: 'Sidebar Top' },
    { value: 'sidebar-bottom', label: 'Sidebar Bottom' },
    { value: 'content-top', label: 'Content Top' },
    { value: 'content-middle', label: 'Content Middle' },
    { value: 'content-bottom', label: 'Content Bottom' },
    { value: 'footer-banner', label: 'Footer Banner' },
    { value: 'popup-modal', label: 'Popup Modal' },
    { value: 'floating-corner', label: 'Floating Corner' },
  ];

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    try {
      const { data, error } = await supabase
        .from('advertisements')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAds(data || []);
    } catch (error) {
      console.error('Error fetching ads:', error);
      setMessage({ type: 'error', text: 'Failed to load advertisements' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (ad: Advertisement) => {
    setEditingAd(ad.id);
    setFormData({
      name: ad.name,
      position: ad.position,
      content: ad.content,
      link_url: ad.link_url || '',
      is_active: ad.is_active,
      start_date: ad.start_date || '',
      end_date: ad.end_date || '',
    });
  };

  const handleAdd = () => {
    setShowAddForm(true);
    setFormData({
      name: '',
      position: 'header-banner',
      content: '',
      link_url: '',
      is_active: true,
      start_date: '',
      end_date: '',
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const adData = {
        ...formData,
        start_date: formData.start_date || null,
        end_date: formData.end_date || null,
        link_url: formData.link_url || null,
      };

      if (editingAd) {
        const { error } = await supabase
          .from('advertisements')
          .update(adData)
          .eq('id', editingAd);
        
        if (error) throw error;
        setMessage({ type: 'success', text: 'Advertisement updated successfully' });
      } else {
        const { error } = await supabase
          .from('advertisements')
          .insert([adData]);
        
        if (error) throw error;
        setMessage({ type: 'success', text: 'Advertisement created successfully' });
      }
      
      setEditingAd(null);
      setShowAddForm(false);
      fetchAds();
    } catch (error) {
      console.error('Error saving ad:', error);
      setMessage({ type: 'error', text: 'Failed to save advertisement' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (adId: string) => {
    if (!confirm('Are you sure you want to delete this advertisement?')) return;

    try {
      const { error } = await supabase
        .from('advertisements')
        .delete()
        .eq('id', adId);
      
      if (error) throw error;
      
      setMessage({ type: 'success', text: 'Advertisement deleted successfully' });
      fetchAds();
    } catch (error) {
      console.error('Error deleting ad:', error);
      setMessage({ type: 'error', text: 'Failed to delete advertisement' });
    }
  };

  const toggleActive = async (adId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('advertisements')
        .update({ is_active: !currentStatus })
        .eq('id', adId);
      
      if (error) throw error;
      
      fetchAds();
    } catch (error) {
      console.error('Error toggling ad status:', error);
      setMessage({ type: 'error', text: 'Failed to update advertisement status' });
    }
  };

  const handleCancel = () => {
    setEditingAd(null);
    setShowAddForm(false);
  };

  const previewAd = (content: string) => {
    // Simple preview - in a real app you'd want a proper preview modal
    alert(`Ad Preview:\n\n${content}`);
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
            <h1 className="text-2xl font-bold text-gray-800">Advertisement Manager</h1>
            <p className="text-gray-600">Manage dynamic ad placements across your site</p>
          </div>
          <button
            onClick={handleAdd}
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Advertisement</span>
          </button>
        </div>

        {message && (
          <div className={`p-4 rounded-lg border ${
            message.type === 'success' 
              ? 'bg-green-50 border-green-200 text-green-700' 
              : 'bg-red-50 border-red-200 text-red-700'
          }`}>
            <div className="flex items-center">
              {message.type === 'success' ? (
                <CheckCircle className="h-5 w-5 mr-2" />
              ) : (
                <AlertCircle className="h-5 w-5 mr-2" />
              )}
              {message.text}
            </div>
          </div>
        )}

        {/* Add/Edit Form */}
        {(showAddForm || editingAd) && (
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-teal-500">
            <h3 className="text-lg font-medium text-gray-800 mb-4">
              {editingAd ? 'Edit Advertisement' : 'Add New Advertisement'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Advertisement Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  placeholder="e.g., Homepage Banner Ad"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Position
                </label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                >
                  {adPositions.map(pos => (
                    <option key={pos.value} value={pos.value}>
                      {pos.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Advertisement Content (HTML)
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500 font-mono text-sm"
                  placeholder="<div class='ad-banner'>Your HTML content here...</div>"
                />
                <p className="text-xs text-gray-500 mt-1">
                  You can use HTML, CSS, and JavaScript. Be careful with external scripts.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link URL (Optional)
                </label>
                <input
                  type="url"
                  value={formData.link_url}
                  onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                  placeholder="https://example.com"
                />
              </div>

              <div className="flex items-center">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="text-sm font-medium text-gray-700">Active</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date (Optional)
                </label>
                <input
                  type="datetime-local"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date (Optional)
                </label>
                <input
                  type="datetime-local"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between mt-6">
              <button
                onClick={() => previewAd(formData.content)}
                className="text-teal-600 hover:text-teal-700 font-medium"
              >
                Preview Content
              </button>
              
              <div className="flex space-x-3">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving || !formData.name || !formData.content}
                  className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>{saving ? 'Saving...' : 'Save'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Ads List */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Schedule</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Performance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {ads.map((ad) => (
                  <tr key={ad.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-800">{ad.name}</div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {ad.content.replace(/<[^>]*>/g, '').substring(0, 50)}...
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {adPositions.find(p => p.value === ad.position)?.label || ad.position}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleActive(ad.id, ad.is_active)}
                        className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
                          ad.is_active 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {ad.is_active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                        <span>{ad.is_active ? 'Active' : 'Inactive'}</span>
                      </button>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {ad.start_date && (
                        <div>Start: {new Date(ad.start_date).toLocaleDateString()}</div>
                      )}
                      {ad.end_date && (
                        <div>End: {new Date(ad.end_date).toLocaleDateString()}</div>
                      )}
                      {!ad.start_date && !ad.end_date && (
                        <span className="text-gray-400">Always</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div>Clicks: {ad.click_count}</div>
                      <div>Views: {ad.impression_count}</div>
                      <div className="text-xs text-gray-400">
                        CTR: {ad.impression_count > 0 ? ((ad.click_count / ad.impression_count) * 100).toFixed(2) : 0}%
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(ad)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(ad.id)}
                          className="text-red-600 hover:text-red-800"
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

        {ads.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Plus className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-600 mb-2">No Advertisements</h3>
            <p className="text-gray-500 mb-4">Get started by creating your first advertisement.</p>
            <button
              onClick={handleAdd}
              className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700"
            >
              Create Advertisement
            </button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};