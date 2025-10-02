import React from 'react';
import { Search, Filter, Plus, Eye, CreditCard as Edit, Ban, CheckCircle, Clock } from 'lucide-react';


export const Vendors: React.FC = () => {
  const vendors = [
    {
      id: 1,
      name: 'Green Grocers',
      owner: 'Alice Johnson',
      email: 'alice@greengrocers.com',
      phone: '+1 234 567 8900',
      status: 'Active',
      verification: 'Verified',
      coins: 5250,
      category: 'Grocery',
      joinDate: '2024-01-10',
      offers: 12
    },
    {
      id: 2,
      name: 'Tech Repair Pro',
      owner: 'Bob Smith',
      email: 'bob@techrepair.com',
      phone: '+1 234 567 8901',
      status: 'Pending',
      verification: 'Pending',
      coins: 890,
      category: 'Electronics',
      joinDate: '2024-01-25',
      offers: 3
    },
    {
      id: 3,
      name: 'Fashion Hub',
      owner: 'Carol Davis',
      email: 'carol@fashionhub.com',
      phone: '+1 234 567 8902',
      status: 'Blocked',
      verification: 'Verified',
      coins: 2150,
      category: 'Fashion',
      joinDate: '2024-01-05',
      offers: 8
    }
  ];


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vendor Management</h1>
          <p className="text-gray-600 mt-1">Manage vendors, their shops, offers, and verification status</p>
        </div>
        <button className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2">
          <Plus size={20} />
          <span>Add Vendor</span>
        </button>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <CheckCircle className="text-orange-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">847</div>
              <div className="text-sm text-gray-600">Active Vendors</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Clock className="text-amber-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">143</div>
              <div className="text-sm text-gray-600">Pending Verification</div>
            </div>
          </div>
        </div>


        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <Ban className="text-red-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">25</div>
              <div className="text-sm text-gray-600">Blocked</div>
            </div>
          </div>
        </div>


        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Edit className="text-orange-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">67</div>
              <div className="text-sm text-gray-600">Profile Updates</div>
            </div>
          </div>
        </div>
      </div>


      <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search vendors..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                <option>All Categories</option>
                <option>Grocery</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Food & Beverage</option>
              </select>
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors">
                <Filter size={20} />
                <span>Filter</span>
              </button>
            </div>
          </div>
        </div>


        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-orange-50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Vendor</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Owner</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Category</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Verification</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Coins</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Offers</th>
                <th className="text-center px-6 py-4 text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {vendors.map((vendor) => (
                <tr key={vendor.id} className="hover:bg-orange-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-medium">
                        {vendor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{vendor.name}</div>
                        <div className="text-sm text-gray-500">ID: #{vendor.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{vendor.owner}</div>
                    <div className="text-sm text-gray-500">{vendor.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-800">
                      {vendor.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      vendor.status === 'Active' ? 'bg-orange-100 text-orange-800' :
                      vendor.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {vendor.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        vendor.verification === 'Verified' ? 'bg-orange-100 text-orange-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {vendor.verification}
                      </span>
                      {vendor.verification === 'Pending' && (
                        <button className="text-xs text-orange-600 hover:text-orange-800 font-medium">Review</button>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{vendor.coins.toLocaleString()}</div>
                    <button className="text-xs text-orange-600 hover:text-orange-800 font-medium">Add Coins</button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{vendor.offers} active</div>
                    <button className="text-xs text-orange-600 hover:text-orange-800 font-medium">Manage</button>
                  </td>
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
                      <button className="p-1 text-gray-400 hover:text-orange-600 transition-colors">
                        <CheckCircle size={16} />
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
            Showing 1 to 3 of 1,247 vendors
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
