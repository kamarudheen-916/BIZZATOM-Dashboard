import React from 'react';
import { Heart, User, Mail, Calendar, Trash2 } from 'lucide-react';
import { useFavoriteUsers } from '@/hooks/useFavoriteUsers';
import { favoriteShopsService } from '@/api/favorite-shops.service';

interface FavoriteUsersTabProps {
  vendorId: string;
}

export const FavoriteUsersTab: React.FC<FavoriteUsersTabProps> = ({ vendorId }) => {
  const { favoriteUsers, loading, error, refetch, meta } = useFavoriteUsers(vendorId, 1, 20);

  const handleRemoveUser = async (userId: string) => {
    if (confirm('Are you sure you want to remove this user from favorites?')) {
      try {
        await favoriteShopsService.removeFavoriteUser(vendorId, userId);
        refetch();
      } catch (error) {
        console.error('Failed to remove user:', error);
        alert('Failed to remove user. Backend endpoint may not be implemented yet.');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">⚠️ {error}</p>
        <p className="text-sm text-yellow-700 mt-1">
          Backend favorite users endpoints may not be implemented yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Heart className="text-red-600" size={24} />
          <h3 className="text-lg font-semibold text-gray-900">Favorite Users</h3>
        </div>
        <div className="text-sm text-gray-600">
          {meta.total} user{meta.total !== 1 ? 's' : ''} favorited this shop
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Heart className="text-pink-600 mt-0.5" size={20} />
          <div>
            <h4 className="font-semibold text-pink-900">About Favorites</h4>
            <p className="text-sm text-pink-800 mt-1">
              These users have marked your shop as a favorite. You can view their details and manage the list. Users who favorite your shop are more likely to visit and make purchases.
            </p>
          </div>
        </div>
      </div>

      {/* Users List */}
      {favoriteUsers.length === 0 ? (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <Heart className="mx-auto text-gray-400 mb-3" size={48} />
          <p className="text-gray-500 mb-2">No users have favorited this shop yet</p>
          <p className="text-sm text-gray-400">
            Encourage customers to favorite your shop for quick access and updates
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {favoriteUsers.map(user => (
            <div
              key={user.id}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <User className="text-orange-600" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">
                      {user.first_name} {user.last_name}
                    </h4>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                      {user.email && (
                        <span className="flex items-center gap-1">
                          <Mail size={14} />
                          {user.email}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        Favorited on {new Date(user.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    {user.phone_number && (
                      <p className="text-sm text-gray-500 mt-1">
                        Phone: {user.phone_number}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveUser(user.user_id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove from favorites"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      {favoriteUsers.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Total Favorites</p>
            <p className="text-2xl font-bold text-gray-900">{meta.total}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">This Month</p>
            <p className="text-2xl font-bold text-gray-900">
              {favoriteUsers.filter(user => {
                const date = new Date(user.created_at);
                const now = new Date();
                return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
              }).length}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Engagement Rate</p>
            <p className="text-2xl font-bold text-green-600">High</p>
          </div>
        </div>
      )}
    </div>
  );
};
