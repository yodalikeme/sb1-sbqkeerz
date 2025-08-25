import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  Settings, 
  Upload, 
  Eye, 
  Users, 
  TrendingUp, 
  Calendar,
  AlertTriangle,
  DollarSign,
  Globe,
  Database,
  FileText,
  Zap
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';

export const DashboardPage: React.FC = () => {
  const quickStats = [
    { label: 'Total Games', value: '6', icon: Database, color: 'bg-blue-500' },
    { label: 'Total Draws', value: '60', icon: Calendar, color: 'bg-green-500' },
    { label: 'Active Ads', value: '3', icon: DollarSign, color: 'bg-yellow-500' },
    { label: 'Site Visitors', value: '12.5K', icon: Eye, color: 'bg-purple-500' },
  ];

  const quickActions = [
    {
      title: 'Add New Draw',
      description: 'Import latest lottery results',
      icon: Upload,
      link: '/admin/draws/import',
      color: 'bg-teal-500'
    },
    {
      title: 'Manage Ads',
      description: 'Control advertisement placements',
      icon: DollarSign,
      link: '/admin/ads',
      color: 'bg-green-500'
    },
    {
      title: 'Game Settings',
      description: 'Configure lottery games',
      icon: Settings,
      link: '/admin/games',
      color: 'bg-blue-500'
    },
    {
      title: 'Site Analytics',
      description: 'View detailed statistics',
      icon: BarChart3,
      link: '/admin/analytics',
      color: 'bg-purple-500'
    }
  ];

  const recentActivity = [
    { action: 'New draw imported', game: 'LOTTO', time: '2 hours ago', type: 'success' },
    { action: 'Ad placement updated', location: 'Homepage Banner', time: '4 hours ago', type: 'info' },
    { action: 'Game config modified', game: 'POWERBALL', time: '1 day ago', type: 'warning' },
    { action: 'User feedback received', source: 'Contact Form', time: '2 days ago', type: 'info' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your lottery site.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="group p-4 rounded-lg border border-gray-200 hover:border-teal-300 hover:shadow-md transition-all duration-200"
              >
                <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                    <p className="text-xs text-gray-600">{activity.game || activity.location || activity.source}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-800">Database</span>
                </div>
                <span className="text-sm text-green-600">Operational</span>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-800">API Services</span>
                </div>
                <span className="text-sm text-green-600">Operational</span>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="font-medium text-gray-800">Cache System</span>
                </div>
                <span className="text-sm text-yellow-600">Degraded</span>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-800">CDN</span>
                </div>
                <span className="text-sm text-green-600">Operational</span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Performance Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 mb-2">98.9%</div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">1.2s</div>
              <div className="text-sm text-gray-600">Avg Load Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">45K</div>
              <div className="text-sm text-gray-600">Monthly Visitors</div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};