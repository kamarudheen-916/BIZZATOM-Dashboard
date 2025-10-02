import React from 'react';
import { Search, Plus, CreditCard as Edit, Trash2, Eye, Store } from 'lucide-react';


export const Categories: React.FC = () => {
  const categories = [
    {
      id: 1,
      name: 'Grocery & Food',
      description: 'Fresh produce, packaged foods, and daily essentials',
      shopCount: 234,
      icon: '🛒',
      status: 'Active',
      createdDate: '2024-01-01'
    },
    {
      id: 2,
      name: 'Electronics',
      description: 'Mobile phones, computers, and electronic accessories',
      shopCount: 156,
      icon: '📱',
      status: 'Active',
      createdDate: '2024-01-01'
    },
    {
      id: 3,
      name: 'Fashion & Apparel',
      description: 'Clothing, footwear, and fashion accessories',
      shopCount: 189,
      icon: '👕',
      status: 'Active',
      createdDate: '2024-01-01'
    },
    {
      id: 4,
      name: 'Health & Beauty',
      description: 'Cosmetics, skincare, and personal care products',
      shopCount: 87,
      icon: '💄',
      status: 'Active',
      createdDate: '2024-01-05'
    },
    {
      id: 5,
      name: 'Home & Garden',
      description: 'Furniture, home decor, and gardening supplies',
      shopCount: 65,
      icon: '🏠',
      status: 'Draft',
      createdDate: '2024-01-10'
    }
  ];


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Category Management</h1>
          <p className="text-gray-600 mt-1">Manage product categories and their associated shops</p>
        </div>
        <button className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2">
          <Plus size={20} />
          <span>Add Category</span>
        </button>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <div className="text-orange-600 text-lg">📁</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">5</div>
              <div className="text-sm text-gray-600">Total Categories</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Store className="text-orange-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">731</div>
              <div className="text-sm text-gray-600">Total Shops</div>
            </div>
          </div>
        </div>


        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <div className="text-orange-600 text-lg">🔥</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">234</div>
              <div className="text-sm text-gray-600">Most Popular</div>
            </div>
          </div>
        </div>


        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <div className="text-orange-600 text-lg">⚡</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">47</div>
              <div className="text-sm text-gray-600">Avg per Category</div>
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
                placeholder="Search categories..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                <option>All Status</option>
                <option>Active</option>
                <option>Draft</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
          {categories.map((category) => (
            <div key={category.id} className="bg-gradient-to-br from-orange-50 to-white border border-orange-200 rounded-2xl p-6 hover:shadow-lg hover:border-orange-300 transition-all duration-300 hover:scale-105">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{category.icon}</div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    category.status === 'Active' ? 'bg-orange-100 text-orange-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {category.status}
                  </span>
                </div>
              </div>


              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{category.description}</p>
              </div>


              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Store size={16} className="text-orange-400" />
                  <span className="text-sm text-gray-600">{category.shopCount} shops</span>
                </div>
                <span className="text-xs text-gray-500">{category.createdDate}</span>
              </div>


              <div className="flex items-center justify-between pt-4 border-t border-orange-100">
                <button className="text-orange-600 hover:text-orange-800 text-sm font-medium flex items-center space-x-1">
                  <Eye size={14} />
                  <span>View Shops</span>
                </button>
                
                <div className="flex items-center space-x-2">
                  <button className="p-1 text-gray-400 hover:text-orange-600 transition-colors">
                    <Edit size={16} />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
