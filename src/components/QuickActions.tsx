import React from 'react';
import { 
  UserPlus, 
  Store, 
  Bell, 
  Settings,
  FileText,
  Shield
} from 'lucide-react';

export const QuickActions: React.FC = () => {
  const actions = [
    { icon: UserPlus, label: 'Add User', color: 'blue' },
    { icon: Store, label: 'Add Vendor', color: 'green' },
    { icon: Bell, label: 'Send Notification', color: 'purple' },
    { icon: FileText, label: 'Generate Report', color: 'orange' },
    { icon: Shield, label: 'Admin Settings', color: 'red' },
    { icon: Settings, label: 'System Config', color: 'gray' }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-600 hover:bg-blue-700',
      green: 'bg-green-600 hover:bg-green-700',
      purple: 'bg-purple-600 hover:bg-purple-700',
      orange: 'bg-orange-600 hover:bg-orange-700',
      red: 'bg-red-600 hover:bg-red-700',
      gray: 'bg-gray-600 hover:bg-gray-700'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-600 hover:bg-gray-700';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              className={`${getColorClasses(action.color)} text-white p-4 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg flex flex-col items-center space-y-2`}
            >
              <Icon size={20} />
              <span className="text-xs font-medium text-center">{action.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Need Help?</h4>
        <p className="text-xs text-blue-700 mb-3">Access documentation and support resources</p>
        <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors">
          View Documentation
        </button>
      </div>
    </div>
  );
};