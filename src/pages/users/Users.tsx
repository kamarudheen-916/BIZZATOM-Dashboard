import React from 'react';
import { Search, Filter, MoreVertical, Plus, Eye, CreditCard as Edit, Trash2, Ban } from 'lucide-react';


export const Users: React.FC = () => {
  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1 234 567 8900',
      status: 'Active',
      coins: 1250,
      joinDate: '2024-01-15',
      referrals: 3
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@email.com',
      phone: '+1 234 567 8901',
      status: 'Blocked',
      coins: 890,
      joinDate: '2024-01-10',
      referrals: 7
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@email.com',
      phone: '+1 234 567 8902',
      status: 'Active',
      coins: 2150,
      joinDate: '2024-01-20',
      referrals: 2
    }
  ];


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-1">Manage all users, their wallets, and activities</p>
        </div>
        <button className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2">
          <Plus size={20} />
          <span>Add User</span>
        </button>
      </div>


      <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search users..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors">
              <Filter size={20} />
              <span>Filter</span>
            </button>
          </div>
        </div>


        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-orange-50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">User</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Contact</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Coins</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Referrals</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Join Date</th>
                <th className="text-center px-6 py-4 text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-orange-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-medium">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">ID: #{user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{user.email}</div>
                    <div className="text-sm text-gray-500">{user.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      user.status === 'Active' 
                        ? 'bg-orange-100 text-orange-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{user.coins.toLocaleString()}</div>
                    <button className="text-xs text-orange-600 hover:text-orange-800 font-medium">Add Coins</button>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{user.referrals}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{user.joinDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center space-x-2">
                      <button className="p-1 text-gray-400 hover:text-orange-600 transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-orange-600 transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-amber-600 transition-colors">
                        <Ban size={16} />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing 1 to 3 of 12,549 users
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">Previous</button>
            <button className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">3</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};
