// frontend/src/contexts/PermissionContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AuthUser } from '@/types/auth.types'; // ✅ Use shared type

export type Permission = string;

interface PermissionContextValue {
  permissions: Permission[];
  user: AuthUser | null;
  hasPermission: (permission: Permission) => boolean;
  hasAnyPermission: (permissions: Permission[]) => boolean;
  hasAllPermissions: (permissions: Permission[]) => boolean;
  setUserPermissions: (user: AuthUser) => void;
  clearPermissions: () => void;
}

const PermissionContext = createContext<PermissionContextValue | undefined>(undefined);

export const PermissionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);

  // Load permissions from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setPermissions(parsedUser.permissions || []);
      } catch (error) {
        console.error('Failed to parse stored user:', error);
      }
    }
  }, []);

  const hasPermission = (permission: Permission): boolean => {
    if (!permissions || permissions.length === 0) return false;
    
    // Super admin has all permissions
    if (permissions.includes('*')) return true;

    // Check exact permission
    if (permissions.includes(permission)) return true;

    // Check wildcard permissions (e.g., "users.*" matches "users.edit")
    const [module] = permission.split('.');
    if (permissions.includes(`${module}.*`)) return true;

    return false;
  };

  const hasAnyPermission = (perms: Permission[]): boolean => {
    return perms.some((perm) => hasPermission(perm));
  };

  const hasAllPermissions = (perms: Permission[]): boolean => {
    return perms.every((perm) => hasPermission(perm));
  };

  const setUserPermissions = (authUser: AuthUser) => {
    setUser(authUser);
    setPermissions(authUser.permissions || []);
    localStorage.setItem('user', JSON.stringify(authUser));
  };

  const clearPermissions = () => {
    setPermissions([]);
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <PermissionContext.Provider
      value={{
        permissions,
        user,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        setUserPermissions,
        clearPermissions,
      }}
    >
      {children}
    </PermissionContext.Provider>
  );
};

export const usePermissions = () => {
  const context = useContext(PermissionContext);
  if (!context) {
    throw new Error('usePermissions must be used within PermissionProvider');
  }
  return context;
};
