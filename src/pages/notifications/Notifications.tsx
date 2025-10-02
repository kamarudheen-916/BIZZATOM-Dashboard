import React, { useState } from 'react';
import { Send, Bell, Users, Store, User, MessageSquare, Clock, CheckCircle } from 'lucide-react';


export const Notifications: React.FC = () => {
  const [activeTab, setActiveTab] = useState('send');


  const recentNotifications = [
    {
      id: 1,
      title: 'Welcome to Bizzatom!',
      message: 'Thank you for joining our platform. Explore amazing offers...',
      recipient: 'All New Users',
      type: 'user',
      sentDate: '2024-01-25 10:30',
      status: 'Delivered',
      readCount: 1247
    },
    {
      id: 2,
      title: 'New Vendor Verification',
      message: 'Please complete your profile verification to start...',
      recipient: 'Pending Vendors',
      type: 'vendor',
      sentDate: '2024-01-25 09:15',
      status: 'Delivered',
      readCount: 23
    },
    {
      id: 3,
      title: 'System Maintenance Notice',
      message: 'Scheduled maintenance tonight from 11 PM to 2 AM...',
      recipient: 'All Users',
      type: 'system',
      sentDate: '2024-01-24 16:00',
      status: 'Delivered',
      readCount: 5674
    }
  ];


  const getTypeColor = (type: string) => {
    switch (type) {
      case 'user': return 'bg-orange-100 text-orange-800';
      case 'vendor': return 'bg-amber-100 text-amber-800';
      case 'system': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };


  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'user': return User;
      case 'vendor': return Store;
      case 'system': return Bell;
      default: return MessageSquare;
    }
  };


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notification Service</h1>
          <p className="text-gray-600 mt-1">Send notifications to users, vendors, and manage communication</p>
        </div>
      </div>


      <div className="flex space-x-1 bg-orange-50 rounded-xl p-1 border border-orange-100">
        <button
          onClick={() => setActiveTab('send')}
          className={`flex-1 px-6 py-3 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'send'
              ? 'bg-white text-gray-900 shadow-sm border border-orange-200'
              : 'text-gray-600 hover:text-orange-600'
          }`}
        >
          Send Notification
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 px-6 py-3 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'history'
              ? 'bg-white text-gray-900 shadow-sm border border-orange-200'
              : 'text-gray-600 hover:text-orange-600'
          }`}
        >
          Notification History
        </button>
      </div>


      {activeTab === 'send' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Compose Notification</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Type</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                  <option>All Users</option>
                  <option>All Vendors</option>
                  <option>Active Users</option>
                  <option>New Users (Last 7 days)</option>
                  <option>Pending Vendors</option>
                  <option>Individual User</option>
                  <option>Individual Vendor</option>
                </select>
              </div>


              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notification Title</label>
                <input
                  type="text"
                  placeholder="Enter notification title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>


              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={6}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                ></textarea>
              </div>


              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                    <option>Normal</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Schedule</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                    <option>Send Now</option>
                    <option>Schedule Later</option>
                  </select>
                </div>
              </div>


              <div className="flex items-center justify-between pt-4">
                <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-orange-50 hover:border-orange-300 transition-colors">
                  Save as Draft
                </button>
                <button className="px-8 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2">
                  <Send size={20} />
                  <span>Send Notification</span>
                </button>
              </div>
            </div>
          </div>


          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users size={16} className="text-orange-600" />
                    <span className="text-sm text-gray-600">Total Users</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">12,549</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Store size={16} className="text-orange-600" />
                    <span className="text-sm text-gray-600">Total Vendors</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Bell size={16} className="text-orange-600" />
                    <span className="text-sm text-gray-600">Sent Today</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">234</span>
                </div>
              </div>
            </div>


            <div className="bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Templates</h3>
              <div className="space-y-3">
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors">
                  <div className="font-medium text-sm text-gray-900">Welcome Message</div>
                  <div className="text-xs text-gray-500 mt-1">For new user registrations</div>
                </button>
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors">
                  <div className="font-medium text-sm text-gray-900">Vendor Approval</div>
                  <div className="text-xs text-gray-500 mt-1">Vendor verification status</div>
                </button>
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors">
                  <div className="font-medium text-sm text-gray-900">System Update</div>
                  <div className="text-xs text-gray-500 mt-1">Maintenance notices</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {activeTab === 'history' && (
        <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Notification History</h3>
              <div className="flex items-center space-x-2">
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                  <option>All Types</option>
                  <option>User Notifications</option>
                  <option>Vendor Notifications</option>
                  <option>System Notifications</option>
                </select>
              </div>
            </div>
          </div>


          <div className="divide-y divide-gray-200">
            {recentNotifications.map((notification) => {
              const TypeIcon = getTypeIcon(notification.type);
              return (
                <div key={notification.id} className="p-6 hover:bg-orange-50/50 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <TypeIcon size={20} className="text-orange-600" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">{notification.title}</h4>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">{notification.message}</p>
                        </div>
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(notification.type)}`}>
                          {notification.type}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-4">
                          <span>To: {notification.recipient}</span>
                          <div className="flex items-center space-x-1">
                            <Clock size={12} />
                            <span>{notification.sentDate}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <CheckCircle size={12} className="text-orange-500" />
                            <span>{notification.readCount.toLocaleString()} reads</span>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            notification.status === 'Delivered' ? 'bg-orange-100 text-orange-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {notification.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>


          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing 3 of 156 notifications
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">Previous</button>
              <button className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">2</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">Next</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
