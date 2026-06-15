// components/admin/AdminRoute.jsx (Complete with Role-Based Access)
import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * AdminRoute Component - Complete Role-Based Access Control
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Component to render
 * @param {string|string[]} props.requiredRole - Required role(s) for access
 * @param {string} props.redirectTo - Redirect path for unauthorized users
 * @param {boolean} props.requireSuperAdmin - Whether super admin is required
 */
const AdminRoute = ({ 
  children, 
  requiredRole = 'admin',
  redirectTo = '/login',
  requireSuperAdmin = false
}) => {
  // Get user data from localStorage (or your auth context)
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const userRole = localStorage.getItem('userRole');
  const userPermissions = JSON.parse(localStorage.getItem('userPermissions') || '[]');
  
  // Define role hierarchy and permissions
  const roleHierarchy = {
    'super_admin': 3,
    'admin': 2,
    'manager': 1,
    'customer': 0
  };
  
  // Check if user has required role
  const hasRequiredRole = () => {
    if (!userRole) return false;
    
    // Handle multiple allowed roles
    if (Array.isArray(requiredRole)) {
      return requiredRole.includes(userRole);
    }
    
    // Check role hierarchy if configured
    if (requireSuperAdmin) {
      return userRole === 'super_admin';
    }
    
    return userRole === requiredRole;
  };
  
  // Check specific permission
  const hasPermission = (permission) => {
    return userPermissions.includes(permission);
  };
  
  // Main authorization check
  const isAuthorized = isAuthenticated && hasRequiredRole();
  
  // Not authenticated
  if (!isAuthenticated) {
    // Store the attempted URL for redirect after login
    const returnUrl = window.location.pathname;
    return <Navigate to={redirectTo} state={{ from: returnUrl }} replace />;
  }
  
  // Authenticated but not authorized
  if (!isAuthorized) {
    // Optionally log unauthorized access attempt
    console.warn(`Unauthorized access attempt by ${localStorage.getItem('userEmail')} to ${window.location.pathname}`);
    
    // Redirect with error message
    return <Navigate to="/" state={{ 
      error: 'Access Denied: You do not have permission to view this page.',
      code: 403
    }} replace />;
  }
  
  // Authorized - render children
  return children;
};

// Custom hook for checking admin access in components
export const useAdminAccess = () => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const userRole = localStorage.getItem('userRole');
  
  const isAdmin = isAuthenticated && userRole === 'admin';
  const isSuperAdmin = isAuthenticated && userRole === 'super_admin';
  const hasAnyAdminRole = isAuthenticated && (userRole === 'admin' || userRole === 'super_admin');
  
  return {
    isAuthenticated,
    isAdmin,
    isSuperAdmin,
    hasAnyAdminRole,
    userRole
  };
};

export default AdminRoute;