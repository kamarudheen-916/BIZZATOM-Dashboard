import React, { useState, useEffect } from 'react';
import { Search, User, X, Store } from 'lucide-react';
import { userService } from '@/api/user.service';
import { vendorService } from '@/api/vendor.service';

interface UserSearchProps {
  onSelect: (userId: string, userData: { name: string; phone: string; role: string }) => void;
  selectedUserId?: string;
}

export const UserSearch: React.FC<UserSearchProps> = ({ onSelect, selectedUserId }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'user' | 'vendor'>('user');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showResults, setShowResults] = useState(false);

  // Debounced search
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.length >= 2) {
        handleSearch();
      } else {
        setResults([]);
        setShowResults(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, searchType]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setShowResults(true);

    try {
      if (searchType === 'user') {
        // ✅ Use existing fetchUsers method
        const response = await userService.fetchUsers(1, 10, {
          search: searchQuery,
        });
        setResults(response.data || []);
      } else {
        // ✅ Use existing fetchVendors method
        const response = await vendorService.fetchVendors(1, 10, {
          search: searchQuery,
        });
        setResults(response.data || []);
      }
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectUser = (user: any) => {
    const userData = {
      name: user.business_name || `${user.first_name || ''} ${user.last_name || ''}`.trim(),
      phone: `${user.country_code} ${user.phone_number}`,
      role: searchType,
    };
    
    setSelectedUser(user);
    onSelect(user.id, userData);
    setShowResults(false);
    setSearchQuery('');
  };

  const handleClear = () => {
    setSelectedUser(null);
    setSearchQuery('');
    setResults([]);
    setShowResults(false);
    onSelect('', { name: '', phone: '', role: '' });
  };

  const handleChangeSearchType = (type: 'user' | 'vendor') => {
    setSearchType(type);
    setResults([]);
    setSearchQuery('');
    setShowResults(false);
    if (selectedUser) {
      handleClear();
    }
  };

  return (
    <div className="space-y-2">
      {/* Search Type Toggle */}
      <div className="flex space-x-2 mb-3">
        <button
          type="button"
          onClick={() => handleChangeSearchType('user')}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center justify-center space-x-2 ${
            searchType === 'user'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <User size={16} />
          <span>Search Users</span>
        </button>
        <button
          type="button"
          onClick={() => handleChangeSearchType('vendor')}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center justify-center space-x-2 ${
            searchType === 'vendor'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Store size={16} />
          <span>Search Vendors</span>
        </button>
      </div>

      {/* Selected User Display */}
      {selectedUser && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              {searchType === 'vendor' ? (
                <Store size={20} className="text-orange-600" />
              ) : (
                <User size={20} className="text-orange-600" />
              )}
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">
                {selectedUser.business_name || `${selectedUser.first_name} ${selectedUser.last_name}`}
              </div>
              <div className="text-xs text-gray-600">
                {selectedUser.country_code} {selectedUser.phone_number}
                {selectedUser.email && ` • ${selectedUser.email}`}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Search Input */}
      {!selectedUser && (
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery.length >= 2 && setShowResults(true)}
              placeholder={`Search ${searchType}s by name, phone, or email...`}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          {/* Search Results Dropdown */}
          {showResults && (
            <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
              {loading ? (
                <div className="p-4 text-center text-gray-500">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600 mx-auto"></div>
                  <p className="text-xs mt-2">Searching {searchType}s...</p>
                </div>
              ) : results.length === 0 && searchQuery.length >= 2 ? (
                <div className="p-4 text-center text-gray-500 text-sm">
                  No {searchType}s found for "{searchQuery}"
                </div>
              ) : searchQuery.length < 2 ? (
                <div className="p-4 text-center text-gray-400 text-sm">
                  Type at least 2 characters to search
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {results.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectUser(item)}
                      className="w-full text-left p-3 hover:bg-orange-50 transition-colors flex items-start space-x-3"
                    >
                      <div className="p-2 bg-orange-100 rounded-lg flex-shrink-0 mt-0.5">
                        {searchType === 'vendor' ? (
                          <Store size={16} className="text-orange-600" />
                        ) : (
                          <User size={16} className="text-orange-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">
                          {item.business_name || `${item.first_name || ''} ${item.last_name || ''}`.trim() || 'Unnamed'}
                          {item.business_label && (
                            <span className="ml-2 text-gray-500 text-xs">({item.business_label})</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500 truncate mt-0.5">
                          {item.country_code} {item.phone_number}
                          {item.email && <span className="ml-2">• {item.email}</span>}
                        </div>
                        {item.city && (
                          <div className="text-xs text-gray-400 truncate mt-0.5">
                            📍 {item.city}, {item.state}
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Click outside to close */}
      {showResults && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowResults(false)}
        />
      )}
    </div>
  );
};
