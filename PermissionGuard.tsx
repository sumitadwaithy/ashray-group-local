import React from 'react';
import { useAuth } from './AuthContext';

interface Props {
  permission: string;
  children: React.ReactNode;
}

const PermissionGuard: React.FC<Props> = ({ permission, children }) => {
  const { hasPermission } = useAuth();

  if (!hasPermission(permission)) {
    return (
      <div className="p-10 text-center text-red-600 font-bold">
        No Access
      </div>
    );
  }

  return <>{children}</>;
};

export default PermissionGuard;