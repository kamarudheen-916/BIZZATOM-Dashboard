import React from 'react';
import { Search, Plus, Shield, CreditCard as Edit, Trash2, Ban, Crown } from 'lucide-react';


export const Admins: React.FC = () => {
  const admins = [
    {
      id: 1,
      name: 'John Admin',
      email: 'john.admin@bizzatom.com',
      role: 'Super Admin',
      permissions: ['All Access'],
      status: 'Active',
      lastLogin: '2024-01-25 14:30',
      createdDate: '2024-01-01'
    },
    {
      id: 2,
      name: 'Sarah Manager',
      email: 'sarah.manager@bizzatom.com',
      role: 'Manager',
      permissions: ['User Management', 'Vendor Management', 'Reports'],
      status: 'Active',
      lastLogin: '2024-01-25 12:15',
      createdDate: '2024-01-05'
    },
    {
      id: 3,
      name: 'Mike Support',
      email: 'mike.support@bizzatom.com',
      role: 'Support Admin',
      permissions: ['User Support', 'Basic Reports'],
      status: 'Active',
      lastLogin: '2024-01-24 16:45',
      createdDate: '2024-01-10'
    },
    {
      id: 4,
      name: 'Lisa Analyst',
      email: 'lisa.analyst@bizzatom.com',
      role: 'Analyst',
      permissions: ['Reports', 'Analytics'],
      status: 'Inactive',
      lastLogin: '2024-01-20 09:30',
      createdDate: '2024-01-15'
    }
  ];


  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Super Admin': return 'bg-orange-100 text-orange-800';
      case 'Manager': return 'bg-amber-100 text-amber-800';
      case 'Support Admin': return 'bg-orange-100 text-orange-800';
      case 'Analyst': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };


  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'Super Admin': return Crown;
      case 'Manager': return Shield;
      default: return Shield;
    }
  };


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Management</h1>
          <p className="text-gray-600 mt-1">Manage admin users, roles, and permissions</p>
        </div>
        <button className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2">
          <Plus size={20} />
          <span>Add Admin</span>
        </button>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Crown className="text-orange-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">1</div>
              <div className="text-sm text-gray-600">Super Admins</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Shield className="text-amber-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">1</div>
              <div className="text-sm text-gray-600">Managers</div>
            </div>
          </div>
        </div>


        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Shield className="text-orange-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">2</div>
              <div className="text-sm text-gray-600">Other Roles</div>
            </div>
          </div>
        </div>


        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">3</div>
              <div className="text-sm text-gray-600">Active Today</div>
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
                placeholder="Search admins..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                <option>All Roles</option>
                <option>Super Admin</option>
                <option>Manager</option>
                <option>Support Admin</option>
                <option>Analyst</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
        </div>


        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-orange-50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Admin</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Role</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Permissions</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Last Login</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Created</th>
                <th className="text-center px-6 py-4 text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {admins.map((admin) => {
                const RoleIcon = getRoleIcon(admin.role);
                return (
                  <tr key={admin.id} className="hover:bg-orange-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-medium">
                          {admin.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{admin.name}</div>
                          <div className="text-sm text-gray-500">{admin.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <RoleIcon size={16} className="text-orange-400" />
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(admin.role)}`}>
                          {admin.role}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {admin.permissions.slice(0, 2).map((permission, index) => (
                          <span key={index} className="inline-flex px-2 py-1 text-xs bg-orange-50 text-orange-700 rounded-full border border-orange-200">
                            {permission}
                          </span>
                        ))}
                        {admin.permissions.length > 2 && (
                          <span className="text-xs text-orange-600">+{admin.permissions.length - 2} more</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        admin.status === 'Active' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {admin.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{admin.lastLogin}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{admin.createdDate}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center space-x-2">
                        <button className="p-1 text-gray-400 hover:text-orange-600 transition-colors">
                          <Edit size={16} />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-amber-600 transition-colors">
                          <Ban size={16} />
                        </button>
                        {admin.role !== 'Super Admin' && (
                          <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>


        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing 4 admins total
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">Previous</button>
            <button className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};
